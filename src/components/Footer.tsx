import Link from "next/link";
import { ArrowUpRight, EnvelopeSimple, Phone } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "./Logo";
import { MapEmbed } from "./MapEmbed";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { hoursByDay } from "@/lib/schedule-text";

type Props = { locale: Locale };

const copy = {
  bg: {
    contact: "Връзка",
    hours: "Тренировки",
    hoursNote: "Всяка тренировка е един час.",
    pages: "Страници",
    // The dojo's own words on the Wix home page.
    words: "Обучението не акцентува към боя и състезателния принцип.",
    awa: "Шисейкан Айкидо Доджо е част от Aikido World Alliance (AWA), основана от Шихан Андрю Сато, VII дан Айкикай.",
  },
  en: {
    contact: "Contact",
    hours: "Classes",
    hoursNote: "Every class lasts one hour.",
    pages: "Pages",
    words: "Training does not emphasise fighting or competition.",
    awa: "Shiseikan Aikido Dojo is part of the Aikido World Alliance (AWA), founded by Shihan Andrew Sato, 7th Dan Aikikai.",
  },
} as const;

const heading = "mb-3 text-base font-semibold";
const quietLink = "inline-flex min-h-11 items-center text-ink-soft underline-offset-4 transition-colors hover:text-ink hover:underline";

/**
 * The address is the headline, because it is what people come to the footer for. Then contact,
 * the class hours (straight from the timetable), the pages and the map. No second button.
 */
export function Footer({ locale }: Props) {
  const d = t(locale);
  const c = copy[locale];
  const addr = dojo.address[locale];
  const year = new Date().getFullYear();

  const pages = [
    { href: localePath(locale, "/програма"), label: d.nav.schedule },
    { href: localePath(locale, "/курс"), label: d.nav.course },
    { href: localePath(locale, "/free-training"), label: d.cta.freeClassShort },
    { href: localePath(locale, "/новини"), label: d.nav.news },
    { href: localePath(locale, "/спонсори"), label: d.nav.sponsors },
    { href: localePath(locale, "/членове"), label: d.nav.members },
  ];

  return (
    <footer id="contact" className="border-t border-sumi">
      <div className="container-x grid gap-x-12 gap-y-12 pb-[var(--s-8)] pt-[var(--s-8)] lg:grid-cols-12">
        <div className="lg:col-span-7">
          <address>
            <a
              href={dojo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block max-w-[22ch] text-[clamp(1.625rem,1.1rem+1.8vw,2.625rem)] font-medium leading-[1.12] tracking-[-0.025em]"
            >
              {addr.street}, {addr.city}
              <ArrowUpRight size={28} weight="light" aria-hidden className="ml-2 inline-block align-[-0.15em] transition-transform duration-200 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              <span className="sr-only">{`, ${d.cta.directions}`}</span>
            </a>
          </address>
          <p className="mt-5 max-w-[46ch] text-ink-soft">{c.words}</p>

          <div className="mt-10 grid gap-10 border-t border-rule pt-8 sm:grid-cols-3">
            <div>
              <h2 className={heading}>{c.contact}</h2>
              <a href={dojo.phoneHref} className="flex min-h-11 items-center gap-2 whitespace-nowrap font-semibold text-ai">
                <Phone size={20} weight="light" aria-hidden />
                {dojo.phone}
              </a>
              <a href={`mailto:${dojo.email}`} className="flex min-h-11 items-center gap-2 text-ai [overflow-wrap:anywhere]">
                <EnvelopeSimple size={20} weight="light" aria-hidden className="flex-none" />
                <span className="text-[0.9375rem]">{dojo.email}</span>
              </a>
            </div>
            <div>
              <h2 className={heading}>{c.hours}</h2>
              <dl className="grid grid-cols-[2.5rem_1fr] gap-y-1 text-[0.9375rem]">
                {hoursByDay(locale).map((h) => (
                  <div key={h.day} className="contents">
                    <dt className="font-semibold">{h.label}</dt>
                    <dd className="tabular-nums text-ink-soft">{h.times}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-[0.9375rem] text-ink-soft">{c.hoursNote}</p>
            </div>
            <nav aria-label={c.pages}>
              <h2 className={heading}>{c.pages}</h2>
              <ul className="-mt-2">
                {pages.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className={quietLink}>
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="lg:col-span-5">
          <MapEmbed locale={locale} />
        </div>
      </div>

      <div className="border-t border-rule">
        <div className="container-x grid gap-x-10 gap-y-2 pb-[calc(7rem+env(safe-area-inset-bottom,0px))] pt-6 text-[0.9375rem] text-ink-soft sm:pb-8 lg:grid-cols-[auto_1fr_auto] lg:items-center">
          <Logo locale={locale} />
          <p className="max-w-[70ch]">{c.awa}</p>
          <p className="flex flex-wrap items-center gap-x-5">
            <span>
              © {year} {locale === "bg" ? dojo.name : dojo.nameEn}
            </span>
            <Link href={localePath(locale, "/privacy-policy")} className={quietLink}>
              {d.footer.privacy}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
