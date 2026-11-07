import "server-only";
import { dojo } from "./site";

/** A free-class request from the form on /free-training. */
export interface Lead {
  locale: "bg" | "en";
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  age: string;
  /** Preselected class id, e.g. "3-20:00" (day-start), or "". */
  slot: string;
  /** Chosen group (kids, adults, morning, mixed), or "" when the visitor left it open. */
  group: string;
}

const GROUPS: Record<string, string> = { kids: "Деца", adults: "Възрастни", morning: "Възрастни сутрин", mixed: "Смесена (деца и възрастни)" };

const DAYS = ["", "Понеделник", "Вторник", "Сряда", "Четвъртък", "Петък", "Събота", "Неделя"];
const slotLabel = (id: string) => {
  const [day, start] = id.split("-");
  return `${DAYS[Number(day)] ?? day} ${start}`;
};

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const LABEL = "Безплатна тренировка";

/** A slow provider must not hold the visitor's request open; past this the form shows the phone. */
const DELIVERY_TIMEOUT_MS = 8_000;

function render(lead: Lead): { subject: string; text: string; html: string } {
  const rows: [string, string][] = [
    ["Заявка", LABEL],
    ["Име", `${lead.firstName} ${lead.lastName}`.trim()],
    ["Телефон", lead.phone],
    ...(lead.email ? ([["Имейл", lead.email]] as [string, string][]) : []),
    ...(lead.age ? ([["Възраст", lead.age]] as [string, string][]) : []),
    ...(lead.group ? ([["Група", GROUPS[lead.group] ?? lead.group]] as [string, string][]) : []),
    ...(lead.slot ? ([["Избран час", slotLabel(lead.slot)]] as [string, string][]) : []),
    ["Език на сайта", lead.locale.toUpperCase()],
  ];
  return {
    subject: `Нова заявка: ${LABEL} — ${lead.firstName}`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    html: `<table cellpadding="6">${rows.map(([k, v]) => `<tr><td><b>${escape(k)}</b></td><td>${escape(v)}</td></tr>`).join("")}</table>`,
  };
}

/**
 * Delivery adapter. Configure ONE of:
 *   RESEND_API_KEY (+ LEAD_FROM_EMAIL on a verified domain) — email via Resend REST API
 *   LEAD_WEBHOOK_URL — POST JSON to any webhook (Make, Zapier, n8n, Slack, …)
 * LEAD_TO_EMAIL defaults to the dojo address.
 */
export async function deliverLead(lead: Lead): Promise<void> {
  const message = render(lead);
  // `||`, not `??`: an empty LEAD_TO_EMAIL= (as .env.example writes it) means "not set".
  const to = process.env.LEAD_TO_EMAIL || dojo.email;

  if (process.env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(DELIVERY_TIMEOUT_MS),
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        // Resend's test sender onboarding@resend.dev delivers only to the Resend account's own
        // address, so production needs LEAD_FROM_EMAIL on a verified domain (docs/MIGRATION.md).
        from: process.env.LEAD_FROM_EMAIL || "Aikidoshiseikan <onboarding@resend.dev>",
        to: [to],
        reply_to: lead.email || undefined,
        subject: message.subject,
        text: message.text,
        html: message.html,
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}`);
    return;
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    // The lead holds a name and a phone number: never send it over plain http.
    if (!webhook.startsWith("https://")) throw new Error("LEAD_WEBHOOK_URL must start with https://");
    const res = await fetch(webhook, {
      method: "POST",
      signal: AbortSignal.timeout(DELIVERY_TIMEOUT_MS),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, subject: message.subject, text: message.text }),
    });
    if (!res.ok) throw new Error(`Webhook ${res.status}`);
    return;
  }

  throw new Error("No lead delivery configured (set RESEND_API_KEY or LEAD_WEBHOOK_URL)");
}
