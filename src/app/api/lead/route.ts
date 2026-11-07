import { NextResponse } from "next/server";
import { deliverLead, type Lead } from "@/lib/lead-delivery";
import {
  hourlyCapReached,
  isAllowedOrigin,
  isFormType,
  mediaType,
  readCappedBody,
  recordLeadSent,
  wantsRedirect,
} from "@/lib/lead-guard";
import { localePath, type Locale } from "@/lib/site";
import { classKinds, slotById } from "@/content/schedule";

const MAX = { name: 80, phone: 30, email: 120 } as const;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;

// Best-effort, per-instance rate limit (Fluid Compute reuses instances).
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  if (hits.size > 5_000) {
    for (const [key, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

/** Trim, cap length and strip control characters (no header/subject injection). */
const str = (v: FormDataEntryValue | null, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max) : "";

/** No spaces or the characters that could split an address list or a header: , ; < > ( ) " */
const EMAIL = /^[^\s@,;<>()"]+@[^\s@,;<>()"]+\.[^\s@,;<>()".]{2,}$/;

type Outcome = "sent" | "malformed" | "invalid" | "rate" | "generic";
const STATUS: Record<Outcome, number> = { sent: 200, malformed: 400, invalid: 422, rate: 429, generic: 502 };
/** The ?error= value the free-training page reads once its script runs (the client's error kinds). */
const QUERY: Record<Outcome, string> = { sent: "sent=1", malformed: "error=invalid", invalid: "error=invalid", rate: "error=rate", generic: "error=generic" };
/** The block the page shows with :target when no script runs (BookingForm's static outcomes). */
const FRAGMENT: Record<Outcome, string> = { sent: "sent", malformed: "error-invalid", invalid: "error-invalid", rate: "error-rate", generic: "error-generic" };

/** The locale a no-JS post came from, when the form carried no locale field. */
const refererLocale = (request: Request): Locale => {
  try {
    return new URL(request.headers.get("referer") ?? "").pathname.startsWith("/en") ? "en" : "bg";
  } catch {
    return "bg";
  }
};

/** fetch() gets JSON with the status the client maps; a classic form post gets a 303 to the page. */
function answer(request: Request, locale: Locale, outcome: Outcome, error?: string) {
  if (wantsRedirect(request)) {
    return NextResponse.redirect(new URL(`${localePath(locale, "/free-training")}?${QUERY[outcome]}#${FRAGMENT[outcome]}`, request.url), 303);
  }
  if (outcome === "sent") return NextResponse.json({ ok: true });
  return NextResponse.json({ error }, { status: STATUS[outcome] });
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (!isFormType(request)) {
    return NextResponse.json({ error: `Unsupported content type ${mediaType(request) || "(none)"}` }, { status: 415 });
  }

  // On Vercel x-real-ip is set by the platform; fall back to the first forwarded hop.
  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) return answer(request, refererLocale(request), "rate", "Too many requests");

  const body = await readCappedBody(request);
  if (!body) return NextResponse.json({ error: "Payload too large" }, { status: 413 });

  let form: FormData;
  try {
    form = await new Response(body, { headers: { "content-type": request.headers.get("content-type") ?? "" } }).formData();
  } catch {
    return answer(request, refererLocale(request), "malformed", "Invalid request");
  }

  const localeField = form.get("locale");
  const locale: Locale = localeField === "en" ? "en" : localeField === "bg" ? "bg" : refererLocale(request);

  // Honeypot: silently accept so bots don't retry.
  if (str(form.get("hp_extra_field"), 200)) return answer(request, locale, "sent");

  const lead: Lead = {
    locale,
    firstName: str(form.get("firstName"), MAX.name),
    lastName: str(form.get("lastName"), MAX.name),
    phone: str(form.get("phone"), MAX.phone),
    email: str(form.get("email"), MAX.email),
    age: str(form.get("age"), 3),
    slot: slotById(str(form.get("slot"), 12)) ? str(form.get("slot"), 12) : "",
    group: classKinds.find((k) => k === str(form.get("group"), 12)) ?? "",
  };

  const phoneOk = /^[+\d][\d\s()-]{5,}$/.test(lead.phone);
  const emailOk = !lead.email || EMAIL.test(lead.email);
  const ageOk = /^\d{1,2}$/.test(lead.age) && Number(lead.age) >= 3;
  if (!lead.firstName || !phoneOk || !emailOk || !ageOk) {
    const msg = locale === "bg" ? "Моля, попълнете задължителните полета коректно." : "Please fill in the required fields correctly.";
    return answer(request, locale, "invalid", msg);
  }

  if (hourlyCapReached()) return answer(request, locale, "rate", "Too many requests");
  recordLeadSent();

  try {
    await deliverLead(lead);
    return answer(request, locale, "sent");
  } catch (error) {
    console.error("[lead] delivery failed", error instanceof Error ? error.message : error);
    return answer(request, locale, "generic");
  }
}
