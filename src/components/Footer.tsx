import Link from "next/link";
import { Logo } from "./Logo";
import { buttonClass } from "./ui";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

type Props = { locale: Locale };

export function Footer({ locale }: Props) {
  const d = t(locale);
  const addr = dojo.address[locale];
  const year = new Date().getFullYear();

  const explore = [
    { href: localePath(locale, "/програма"), label: d.nav.schedule },
    { href: localePath(locale, "/курс"), label: d.nav.course },
    { href: localePath(locale, "/free-training"), label: d.cta.freeClassShort },
    { href: localePath(locale, "/новини"), label: d.nav.news },
    { href: localePath(locale, "/спонсори"), label: d.nav.sponsors },
    { href: localePath(locale, "/членове"), label: d.nav.members },
  ];

  return (
    <footer id="contact" className="on-dusk relative isolate overflow-hidden bg-dusk text-white">

      <div className="container-x grid gap-14 pb-16 pt-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow">{d.footer.visit}</p>
          <p className="mt-6 font-display text-h2 leading-tight">{d.footer.tagline}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={localePath(locale, "/free-training")} className={buttonClass("light")}>
              {d.cta.freeClass}
            </Link>
            <a href={dojo.phoneHref} className={buttonClass("outline-light")}>
              {d.cta.call}
            </a>
          </div>
        </div>

        <address className="not-italic md:col-span-4 md:col-start-7">
          <p className="eyebrow">{d.footer.contact}</p>
          <ul className="mt-6 space-y-4 text-lg">
            <li>
              <a href={dojo.phoneHref} className="transition-colors duration-150 hover:text-tide-light">
                {dojo.phone}
              </a>
              <span className="block text-sm text-white/60">
                {dojo.headInstructor[locale]}, {dojo.headInstructor.rank[locale]}
              </span>
            </li>
            <li>
              <a href={`mailto:${dojo.email}`} className="break-all transition-colors duration-150 hover:text-tide-light">
                {dojo.email}
              </a>
            </li>
            <li>
              <a href={dojo.mapsUrl} target="_blank" rel="noopener noreferrer" className="group transition-colors duration-150 hover:text-tide-light">
                {addr.street}
                <span className="block">{addr.city}</span>
                <span className="mt-1 inline-flex items-center gap-1 text-sm text-tide-light">
                  {d.cta.directions}
                </span>
              </a>
            </li>
          </ul>
        </address>

        <nav aria-label={d.footer.explore} className="md:col-span-2 md:col-start-11">
          <p className="eyebrow">{d.footer.explore}</p>
          <ul className="mt-4 space-y-0.5">
            {explore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-2.5 text-white/80 transition-colors duration-150 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-start justify-between gap-6 pb-28 pt-8 text-sm text-white/55 sm:flex-row sm:items-center sm:pb-8">
          <Logo locale={locale} isInverted />
          <p>
            © {year} {locale === "bg" ? dojo.name : dojo.nameEn}. {d.footer.rights} · {dojo.affiliation}
          </p>
        </div>
      </div>
    </footer>
  );
}
