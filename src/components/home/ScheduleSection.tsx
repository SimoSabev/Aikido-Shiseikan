import { ChapterHead } from "@/components/ChapterHead";
import { TextLink } from "@/components/TextLink";
import { WeekSchedule } from "@/components/WeekSchedule";
import { Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

/** The week as an agenda; every class books itself (?slot=). The audience notes live on /програма. */
export function ScheduleSection({ locale }: { locale: Locale }) {
  const c = homeContent[locale];
  const d = t(locale);

  return (
    <section id="programa" className="scroll-mt-24 pb-[var(--section)]" aria-labelledby="week">
      <div className="container-x">
        <ChapterHead id="week" title={c.scheduleTitle} lead={c.scheduleLead} />
        <Reveal className="mt-[var(--s-7)]">
          <WeekSchedule locale={locale} />
        </Reveal>
        <TextLink href={localePath(locale, "/програма")} className="mt-6">
          {d.cta.seeSchedule}
        </TextLink>
      </div>
    </section>
  );
}
