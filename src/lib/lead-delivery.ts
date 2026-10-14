import "server-only";
import { dojo } from "./site";

export interface Lead {
  kind: "free-training" | "course";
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

function render(lead: Lead): { subject: string; text: string; html: string } {
  const label = lead.kind === "free-training" ? "Безплатна тренировка" : "Курс за начинаещи";
  const rows: [string, string][] = [
    ["Заявка", label],
    ["Име", `${lead.firstName} ${lead.lastName}`.trim()],
    ["Телефон", lead.phone],
    ...(lead.email ? ([["Имейл", lead.email]] as [string, string][]) : []),
    ...(lead.age ? ([["Възраст", lead.age]] as [string, string][]) : []),
    ...(lead.group ? ([["Група", GROUPS[lead.group] ?? lead.group]] as [string, string][]) : []),
    ...(lead.slot ? ([["Избран час", slotLabel(lead.slot)]] as [string, string][]) : []),
    ["Език на сайта", lead.locale.toUpperCase()],
  ];
  return {
    subject: `Нова заявка: ${label} — ${lead.firstName}`,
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
  const to = process.env.LEAD_TO_EMAIL ?? dojo.email;

  if (process.env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL ?? "Aikidoshiseikan <onboarding@resend.dev>",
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

  if (process.env.LEAD_WEBHOOK_URL) {
    const res = await fetch(process.env.LEAD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, subject: message.subject, text: message.text }),
    });
    if (!res.ok) throw new Error(`Webhook ${res.status}`);
    return;
  }

  throw new Error("No lead delivery configured (set RESEND_API_KEY or LEAD_WEBHOOK_URL)");
}
