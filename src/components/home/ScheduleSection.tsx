import Link from "next/link";
import { ChapterHead } from "@/components/ChapterHead";
import { TextLink } from "@/components/TextLink";
import { WeekSchedule } from "@/components/WeekSchedule";
import { Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { NextClassRows } from "./NextClassRows";

/**
 * The one schedule section, right after the hero: a printed notice. The nearest class for each
 * audience sits directly above the week as three ruled lines; the week is one row per weekday.
 * Every class books itself (?slot=). The audience notes live on /програма and are linked as text.
 */
export function ScheduleSection({ locale }: { locale: Locale }) {
  const c = homeContent[locale];
  const d = t(locale);

  return (
    <section id="programa" className="py-[var(--major)]" aria-labelledby="week">
      <div className="container-x">
        <ChapterHead id="week" title={c.scheduleTitle} lead={c.scheduleLead} />

        <div className="mt-[var(--s-7)] max-w-[36rem]">
          <h3 className="font-ui text-[1.0625rem] font-semibold">{c.hero.slotsLabel}</h3>
          <div className="mt-3">
            <NextClassRows locale={locale} />
          </div>
        </div>

        <Reveal className="mt-[var(--s-7)]">
          <WeekSchedule locale={locale} />
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 font-ui">
          <nav aria-label={c.whoLabel} className="flex flex-wrap items-center gap-x-6">
            <span className="text-ink-soft">{c.whoLabel}:</span>
            {c.audiences.map((a) => (
              <Link key={a.id} href={`${localePath(locale, "/програма")}#${a.id}`} className="inline-flex min-h-11 items-center font-semibold text-ai underline underline-offset-4 hover:text-ai-deep">
                {a.title}
              </Link>
            ))}
          </nav>
          <TextLink href={localePath(locale, "/програма")}>{d.cta.seeSchedule}</TextLink>
        </div>
      </div>
    </section>
  );
}
