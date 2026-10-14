import { PageHero } from "@/components/PageHero";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";

type Props = { locale: Locale };

/**
 * NEW page: Wix linked /privacy-policy but served a 404. Required (GDPR) because
 * the forms collect names, phone numbers, ages and emails. Review with the dojo.
 * The site sets no cookies and this text says nothing about analytics.
 * OWNER-CONFIRM (dojo/policies.md): the 12-month retention period is migration copy.
 */
const copy = {
  bg: {
    title: "Политика за поверителност",
    updated: "Последна актуализация: октомври 2026 г.",
    photoAlt: "Празната слънчева зала на доджото със светли ивици по татамито",
    sections: [
      ["Кой обработва данните", `Шисейкан Айкидо Доджо, Варна. Контакт: ${dojo.email}, ${dojo.phone}.`],
      ["Какви данни събираме", "Име, фамилия, телефон, имейл и възраст, само когато ги изпратите чрез формулярите за записване."],
      ["За какво ги използваме", "Единствено за да се свържем с вас относно тренировки, групи и курсове. Не изпращаме реклами и не продаваме данни."],
      ["Колко време ги пазим", "До 12 месеца след последния контакт, освен ако не станете член на клуба."],
      ["Вашите права", "Можете да поискате достъп, корекция или изтриване на данните си по всяко време на посочения имейл. Имате право на жалба до Комисията за защита на личните данни."],
      ["Бисквитки и карта", "Сайтът не задава бисквитки. Картата на Google Maps във футъра се зарежда едва след като натиснете „Покажи картата“: тогава Google получава вашия IP адрес и може да запише свои бисквитки. Ако не натиснете, нищо не се зарежда от Google."],
    ],
  },
  en: {
    title: "Privacy policy",
    updated: "Last updated: October 2026",
    photoAlt: "The empty sunlit dojo hall with bright stripes across the tatami",
    sections: [
      ["Who processes the data", `Shiseikan Aikido Dojo, Varna. Contact: ${dojo.email}, ${dojo.phone}.`],
      ["What we collect", "First name, last name, phone, email and age, only when you send them through the sign-up forms."],
      ["Why we use it", "Only to contact you about classes, groups and courses. We do not send advertising or sell data."],
      ["How long we keep it", "Up to 12 months after our last contact, unless you become a club member."],
      ["Your rights", "You may request access, correction or deletion of your data at any time via the email above, and you may complain to the Bulgarian Commission for Personal Data Protection."],
      ["Cookies and map", "This website does not set cookies. The Google Maps map in the footer loads only after you press “Show the map”: then Google receives your IP address and may set its own cookies. If you do not press it, nothing is loaded from Google."],
    ],
  },
} as const;

export function PrivacyPage({ locale }: Props) {
  const c = copy[locale];
  return (
    <>
      <PageHero photo="dojo-hall-warm-1" alt={c.photoAlt} focus="object-[50%_75%]" title={c.title} lead={c.updated} />
      <section className="pb-[var(--section)]" aria-label={c.title}>
        <div className="container-x">
          <div className="max-w-[68ch]">
            {c.sections.map(([h, p]) => (
              <section key={h} className="border-t border-ink/15 py-6 first:border-ink/25">
                <h2 className="text-h3">{h}</h2>
                <p className="mt-3 text-ink-soft">{p}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
