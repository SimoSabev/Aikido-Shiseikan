import { existsSync } from "node:fs";
import { join } from "node:path";
import contacts from "./data/contacts.json";
import faq from "./data/faq.json";
import partners from "./data/partners.json";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** The admin saves a logo under the sponsor's file name (/media/partners/partners/brevco/logo.png). */
const LOGO = /^\/media\/partners\/(?!.*\.\.)[\w./-]+\.(png|jpe?g|webp)$/i;

function isHttps(url: string): boolean {
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
}

function contactProblems(): string[] {
  const where = "Контакти";
  const out: string[] = [];
  if (contacts.phone.replace(/\D/g, "").length < 8) out.push(`${where}: напишете телефона с поне 8 цифри, например +359 888 005561.`);
  if (!EMAIL.test(contacts.email.trim())) out.push(`${where}: имейлът не изглежда верен.`);
  if (!contacts.streetBg.trim() || !contacts.streetEn.trim()) out.push(`${where}: попълнете адреса на български и на английски.`);
  for (const [name, url] of [["Facebook", contacts.facebook], ["Instagram", contacts.instagram]] as const) {
    if (url.trim() && !isHttps(url.trim())) out.push(`${where}: връзката към ${name} трябва да започва с https:// (или да е празна).`);
  }
  return out;
}

function faqProblems(): string[] {
  return (["bg", "en"] as const).flatMap((lang) => {
    const name = lang === "bg" ? "на български" : "на английски";
    const items = faq[lang];
    const out = items.flatMap((item, i) =>
      Boolean(item.q.trim()) === Boolean(item.a.trim())
        ? []
        : [`Чести въпроси ${name}, въпрос ${i + 1}: попълнете и въпроса, и отговора (или изтрийте реда).`],
    );
    if (!items.some((item) => item.q.trim() && item.a.trim())) out.push(`Чести въпроси ${name}: нужен е поне един въпрос с отговор.`);
    return out;
  });
}

function partnerProblems(): string[] {
  return partners.partners.flatMap((p, i) => {
    const where = `Спонсор ${i + 1} (${p.name.name.trim() || "без име"})`;
    const out: string[] = [];
    if (!p.name.name.trim()) out.push(`${where}: напишете името.`);
    if (!isHttps(p.href.trim())) out.push(`${where}: връзката трябва да започва с https://.`);
    if (!p.logo || !LOGO.test(p.logo)) out.push(`${where}: качете логото като PNG, JPG или WebP.`);
    else if (!existsSync(join(process.cwd(), "public", p.logo))) out.push(`${where}: файлът ${p.logo} липсва; качете логото отново.`);
    return out;
  });
}

/**
 * Fails the build when the admin's "Контакти", "Чести въпроси" or "Спонсори" holds something the
 * site cannot show: a phone without enough digits, an email or link that cannot work, a question
 * without its answer, a sponsor without a logo file. The messages are in Bulgarian, for the owner.
 * Like schedule-check.ts it runs from next.config.ts, before any page is built.
 */
export function assertValidContent(): void {
  const problems = [...contactProblems(), ...faqProblems(), ...partnerProblems()];
  if (problems.length) {
    throw new Error(`Съдържанието от админ панела има грешка (файловете в src/content/data/):\n  ${problems.join("\n  ")}`);
  }
}
