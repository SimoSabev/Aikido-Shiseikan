import "server-only";
import { SITE_URL } from "./site";

/**
 * Request checks for POST /api/lead, kept apart from the route so it reads as one flow.
 * All limits are per instance (Fluid Compute reuses instances); the Vercel WAF rule in
 * docs/MIGRATION.md is the shared limit in front of them.
 */

/** The form sends about 1.5 kB; anything over this is not our form. */
export const MAX_BODY_BYTES = 10_240;

const FORM_TYPES = new Set(["multipart/form-data", "application/x-www-form-urlencoded"]);
const SITE_HOST = new URL(SITE_URL).host;
const SITE_APEX = SITE_HOST.replace(/^www\./, "");

/** The bare media type, e.g. "multipart/form-data". */
export const mediaType = (request: Request): string =>
  (request.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();

export const isFormType = (request: Request): boolean => FORM_TYPES.has(mediaType(request));

/**
 * Same-origin posts only. Browsers send Origin on every POST, including a no-JS form post, so
 * a same-host form passes; a missing Origin (curl, old clients) is allowed for now. "null" or
 * any other host is refused. X-Forwarded-Host counts only on Vercel, whose proxy sets it; on any
 * other server a client could send it to pass for any host.
 */
export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (origin === null) return true;
  let host: string;
  try {
    host = new URL(origin).host;
  } catch {
    return false;
  }
  const forwarded = process.env.VERCEL ? request.headers.get("x-forwarded-host") : null;
  const own = [request.headers.get("host"), forwarded, SITE_HOST, SITE_APEX];
  return own.some((h) => h !== null && h.toLowerCase() === host.toLowerCase());
}

/**
 * A classic form post (no JS) gets a 303 back to the page; fetch() gets JSON. Browsers mark a
 * form navigation with Sec-Fetch-Mode: navigate and fetch() with cors/same-origin, so the
 * current client needs no extra header. Without Sec-Fetch-* we go by Accept.
 */
export function wantsRedirect(request: Request): boolean {
  const mode = request.headers.get("sec-fetch-mode");
  if (mode) return mode === "navigate";
  const accept = request.headers.get("accept") ?? "";
  return accept.includes("text/html") && !accept.includes("application/json");
}

/** Reads the body up to MAX_BODY_BYTES; null when it is larger (whatever Content-Length said). */
export async function readCappedBody(request: Request): Promise<Blob | null> {
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return null;
  if (!request.body) return new Blob([]);
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return new Blob(chunks as BlobPart[]);
}

/** The one key every request shares when the client address cannot be trusted (off Vercel). */
const LOCAL_KEY = "local";

/**
 * The key the rate limits count by. On Vercel the platform sets x-real-ip (and x-forwarded-for)
 * itself, so they name the client. Anywhere else (next start, another host) a client can send
 * those headers with any value and get a fresh limit per request, so they are ignored and every
 * request shares one local key: the limits then hold for the whole server, which is stricter.
 */
export function clientKey(request: Request): string {
  if (!process.env.VERCEL) return LOCAL_KEY;
  return request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? LOCAL_KEY;
}

const HOUR_MS = 3_600_000;
const MAX_LEADS_PER_HOUR = 30;
/** One address may use only a share of the hourly cap, so a few addresses cannot use it all up. */
const MAX_LEADS_PER_IP_PER_HOUR = 5;
let sent: readonly { at: number; ip: string }[] = [];

/**
 * True once this instance has sent MAX_LEADS_PER_HOUR leads in the last hour, or this address
 * MAX_LEADS_PER_IP_PER_HOUR of them.
 */
export function hourlyCapReached(ip: string): boolean {
  const now = Date.now();
  sent = sent.filter((s) => now - s.at < HOUR_MS);
  return sent.length >= MAX_LEADS_PER_HOUR || sent.filter((s) => s.ip === ip).length >= MAX_LEADS_PER_IP_PER_HOUR;
}

export function recordLeadSent(ip: string): void {
  sent = [...sent, { at: Date.now(), ip }];
}
