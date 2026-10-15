import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "./PageHero";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

const callLead = { bg: "Обадете ни се", en: "Call us" } as const;

/**
 * A kind, quiet 404: say what happened, then four ways on as a ruled index: home, the schedule,
 * the phone and the one text link to the free class. No button, no photograph.
 */
export function NotFoundView({ locale }: { locale: Locale }) {
  const d = t(locale);
  const rowClass = "group flex min-h-14 items-center justify-between gap-6 py-3 text-lead underline-offset-4 hover:underline";
  const arrow = (
    <ArrowRight size={20} weight="light" aria-hidden className="flex-none text-ai transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5" />
  );
  const row = (href: string, label: string) => (
    <li key={href} className="border-b border-rule">
      <Link href={href} className={rowClass}>
        {label}
        {arrow}
      </Link>
    </li>
  );

  return (
    <>
      <PageHero title={d.notFound.title} lead={d.notFound.body} />
      <section className="pb-[var(--major)]" aria-label={d.notFound.title}>
        <div className="container-x">
          <ul className="max-w-[40rem] border-t border-sumi">
            {row(localePath(locale, "/"), d.notFound.home)}
            {row(localePath(locale, "/програма"), d.cta.seeSchedule)}
            <li className="border-b border-rule">
              <a href={dojo.phoneHref} className={rowClass}>
                <span>
                  {callLead[locale]}: <span className="whitespace-nowrap">{dojo.phone}</span>
                </span>
                {arrow}
              </a>
            </li>
            {row(localePath(locale, "/free-training"), d.cta.freeClass)}
          </ul>
        </div>
      </section>
    </>
  );
}
