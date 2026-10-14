import { NextResponse } from "next/server";
import { deliverLead, type Lead } from "@/lib/lead-delivery";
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

export async function POST(request: Request) {
  // On Vercel x-real-ip is set by the platform; fall back to the first forwarded hop.
  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: silently accept so bots don't retry.
  if (str(form.get("hp_extra_field"), 200)) return NextResponse.json({ ok: true });

  const locale = form.get("locale") === "en" ? "en" : "bg";
  const kind = form.get("kind") === "course" ? "course" : "free-training";
  const lead: Lead = {
    kind,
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
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email);
  const emailOk = lead.email ? emailValid : kind === "free-training";
  const ageOk = kind === "course" || (/^\d{1,2}$/.test(lead.age) && Number(lead.age) >= 3);
  if (!lead.firstName || !phoneOk || !emailOk || !ageOk) {
    const msg = locale === "bg" ? "Моля, попълнете задължителните полета коректно." : "Please fill in the required fields correctly.";
    return NextResponse.json({ error: msg }, { status: 422 });
  }

  try {
    await deliverLead(lead);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[lead] delivery failed", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: undefined }, { status: 502 });
  }
}
