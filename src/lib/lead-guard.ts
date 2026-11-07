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
 * any other host is refused.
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
  const own = [request.headers.get("host"), request.headers.get("x-forwarded-host"), SITE_HOST, SITE_APEX];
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

const HOUR_MS = 3_600_000;
const MAX_LEADS_PER_HOUR = 30;
let sentAt: readonly number[] = [];

/** True once this instance has sent MAX_LEADS_PER_HOUR leads in the last hour. */
export function hourlyCapReached(): boolean {
  const now = Date.now();
  sentAt = sentAt.filter((t) => now - t < HOUR_MS);
  return sentAt.length >= MAX_LEADS_PER_HOUR;
}

export function recordLeadSent(): void {
  sentAt = [...sentAt, Date.now()];
}
