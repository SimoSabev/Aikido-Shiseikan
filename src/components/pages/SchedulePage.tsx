import { FindUs } from "@/components/FindUs";
import { FreeClassLink } from "@/components/FreeClassLink";
import { NextClasses } from "@/components/schedule/NextClasses";
import { PageHero } from "@/components/PageHero";
import { TrainedElsewhere } from "@/components/TrainedElsewhere";
import { WeekSchedule } from "@/components/WeekSchedule";
import { Reveal } from "@/components/motion/Reveal";
import type { Locale } from "@/lib/site";
import { AudienceBlocks } from "./AudienceBlocks";

type Props = { locale: Locale };

const copy = {
  bg: {
    title: "Седмична програма",
    lead: "В Шисейкан Айкидо Доджо предлагаме занимания за малки и големи, в удобни часове сутрин, вечер и през уикендите.",
    weekHint: "Изберете час и формулярът се попълва сам.",
    freeLine: "Първата тренировка е безплатна, без значение коя група.",
  },
  en: {
    title: "Weekly schedule",
    lead: "At Shiseikan Aikido Dojo we offer classes for young and old, at convenient times in the morning, evening and at weekends.",
    weekHint: "Pick a class and the form fills itself in.",
    freeLine: "Your first class is free, whichever group you choose.",
  },
} as const;

/** The timetable is the page: a type-only head, the printed week, then ruled blocks for who trains when and how to find us. */
export function SchedulePage({ locale }: Props) {
  const c = copy[locale];

  return (
    <>
      <PageHero title={c.title} lead={c.lead}>
        <div className="mt-7" data-print-hide="">
          <NextClasses locale={locale} className="max-w-[36rem]" />
        </div>
      </PageHero>

      <section className="pb-[var(--major)]" aria-label={c.title}>
        <div className="container-x">
          <p className="mb-6 max-w-[60ch] text-ink-soft" data-print-hide="">
            {c.weekHint}
          </p>
          <Reveal>
            <WeekSchedule locale={locale} />
          </Reveal>
        </div>
      </section>

      <AudienceBlocks locale={locale} />
      <FindUs locale={locale}>
        <div className="mt-8 border-t border-rule pt-4" data-print-hide="">
          <TrainedElsewhere locale={locale} />
        </div>
      </FindUs>
      <FreeClassLink locale={locale}>{c.freeLine}</FreeClassLink>
    </>
  );
}
