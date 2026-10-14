import Link from "next/link";
import { Logo } from "./Logo";
import { MapEmbed } from "./MapEmbed";
import { NextClassLine } from "./NextClassChip";
import { buttonClass } from "./ui";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

type Props = { locale: Locale };

/**
 * Quiet and wide, on the light ground: address and phone first, the one
 * button once, a plain next-class line, the dojo's own harmony wording instead
 * of a slogan, legal links last.
 */
export function Footer({ locale }: Props) {
  const d = t(locale);
  const addr = dojo.address[locale];
  const year = new Date().getFullYear();

  const explore = [
    { href: localePath(locale, "/програма"), label: d.nav.schedule },
    { href: localePath(locale, "/курс"), label: d.nav.course },
    { href: localePath(locale, "/новини"), label: d.nav.news },
    { href: localePath(locale, "/спонсори"), label: d.nav.sponsors },
    { href: localePath(locale, "/членове"), label: d.nav.members },
  ];

  return (
    <footer id="contact" className="border-t border-ink/12 bg-washi-2">
      <div className="container-x grid gap-10 pb-12 pt-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-10">
        <address className="not-italic text-[0.95rem] leading-relaxed text-ink-soft lg:col-span-3">
          <a
            href={dojo.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block font-semibold text-ink underline-offset-4 hover:underline"
          >
            {addr.street}
            <span className="block">{addr.city}</span>
            <span className="sr-only">{`, ${d.cta.directions}`}</span>
          </a>
          <a href={dojo.phoneHref} className="mt-3 inline-block whitespace-nowrap py-2 text-base font-semibold text-ai underline-offset-4 hover:underline">
            {dojo.phone}
          </a>
          <p>
            {dojo.headInstructor[locale]}, {dojo.headInstructor.rank[locale]}
          </p>
          <p>
            <a href={`mailto:${dojo.email}`} className="inline-block break-all py-2 underline-offset-4 hover:text-ink hover:underline">
              {dojo.email}
            </a>
          </p>
        </address>

        <div className="lg:col-span-3">
          <p className="max-w-[30ch] text-ink">{d.footer.statement}</p>
          <Link href={localePath(locale, "/free-training")} className={buttonClass("primary", "mt-5")}>
            {d.cta.freeClass}
          </Link>
          <p className="mt-4 text-[0.95rem]">
            <NextClassLine locale={locale} />
          </p>
        </div>

        <nav aria-label={d.footer.explore} className="lg:col-span-2">
          <ul>
            {explore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-ink-soft transition-colors duration-150 hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sm:col-span-2 lg:col-span-4">
          <MapEmbed locale={locale} />
        </div>
      </div>

      <div className="border-t border-ink/12">
        <div className="container-x flex flex-col items-start justify-between gap-5 pb-[calc(7rem+env(safe-area-inset-bottom,0px))] pt-8 text-sm text-ink-soft sm:flex-row sm:items-center sm:pb-8">
          <Logo locale={locale} />
          <p className="flex flex-wrap items-center gap-x-4">
            <span>
              © {year} {locale === "bg" ? dojo.name : dojo.nameEn}. {d.footer.rights}
            </span>
            <Link href={localePath(locale, "/privacy-policy")} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink">
              {d.footer.privacy}
            </Link>
            <span>{dojo.affiliation}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
