import Link from "next/link";
import { Logo } from "./Logo";
import { MapEmbed } from "./MapEmbed";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

type Props = { locale: Locale };

/**
 * A colophon on paper-deep: the wordmark, the address as a small block, phone and email, the pages
 * in one row and the framed map. No second button, no slogan; the legal line comes last.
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
    <footer id="contact" className="border-t border-sumi bg-washi-2">
      <div className="container-x grid gap-12 pb-[var(--tight)] pt-[var(--major)] lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-6">
          <Logo locale={locale} />

          <address className="mt-8 grid gap-6 not-italic sm:grid-cols-2">
            <div>
              <a href={dojo.mapsUrl} target="_blank" rel="noopener noreferrer" className="block underline-offset-4 hover:underline">
                {addr.street}
                <span className="block">{addr.city}</span>
                <span className="sr-only">{`, ${d.cta.directions}`}</span>
              </a>
              <p className="mt-3 text-ink-soft">
                {dojo.headInstructor[locale]}, {dojo.headInstructor.rank[locale]}
              </p>
            </div>
            <div className="font-ui">
              <a href={dojo.phoneHref} className="inline-block whitespace-nowrap py-2 font-semibold text-ai underline underline-offset-4">
                {dojo.phone}
              </a>
              <p>
                <a href={`mailto:${dojo.email}`} className="inline-block break-all py-2 underline underline-offset-4">
                  {dojo.email}
                </a>
              </p>
            </div>
          </address>

          <nav aria-label={d.footer.explore} className="mt-10 border-t border-rule pt-3 font-ui">
            <ul className="flex flex-wrap gap-x-8">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-11 items-center text-ink-soft underline-offset-4 hover:text-ink hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <MapEmbed locale={locale} />
        </div>
      </div>

      <div className="border-t border-rule">
        <div className="container-x flex flex-wrap items-center gap-x-6 gap-y-1 pb-[calc(7rem+env(safe-area-inset-bottom,0px))] pt-6 font-ui text-[0.9375rem] text-ink-soft sm:pb-8">
          <span>
            © {year} {locale === "bg" ? dojo.name : dojo.nameEn}. {d.footer.rights}
          </span>
          <Link href={localePath(locale, "/privacy-policy")} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink">
            {d.footer.privacy}
          </Link>
          <span>{dojo.affiliation}</span>
        </div>
      </div>
    </footer>
  );
}
