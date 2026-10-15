import Link from "next/link";
import { FindUs } from "@/components/FindUs";
import { NextClasses } from "@/components/schedule/NextClasses";
import { PageHero } from "@/components/PageHero";
import { TrainedElsewhere } from "@/components/TrainedElsewhere";
import { WeekSchedule } from "@/components/WeekSchedule";
import { Reveal } from "@/components/motion/Reveal";
import { buttonClass } from "@/components/ui";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { AudienceBlocks } from "./AudienceBlocks";

type Props = { locale: Locale };

const copy = {
  bg: {
    title: "Седмична програма",
    lead: "В Шисейкан Айкидо Доджо предлагаме занимания за малки и големи, в удобни часове сутрин, вечер и през уикендите.",
    photoAlt: "Деца се покланят в голямата зала на доджото",
    weekHint: "Изберете час и формулярът се попълва сам.",
    freeLine: "Първата тренировка е безплатна, без значение коя група.",
  },
  en: {
    title: "Weekly schedule",
    lead: "At Shiseikan Aikido Dojo we offer classes for young and old, at convenient times in the morning, evening and at weekends.",
    photoAlt: "Children bowing in the large hall of the dojo",
    weekHint: "Pick a class and the form fills itself in.",
    freeLine: "Your first class is free, whichever group you choose.",
  },
} as const;

export function SchedulePage({ locale }: Props) {
  const c = copy[locale];
  const d = t(locale);

  return (
    <>
      <PageHero photo="kids-class-wide" alt={c.photoAlt} focus="object-[50%_68%]" title={c.title} lead={c.lead}>
        <div className="mt-7" data-print-hide="">
          <NextClasses locale={locale} className="max-w-[36rem]" />
        </div>
      </PageHero>

      <section className="pb-14 md:pb-20" aria-label={c.title}>
        <div className="container-x">
          <p className="mb-6 max-w-[60ch] text-ink-soft" data-print-hide="">
            {c.weekHint}
          </p>
          <WeekSchedule locale={locale} />
          <Reveal className="mt-10 flex flex-col items-start gap-5 border-t border-ink/25 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[44ch] text-lead">{c.freeLine}</p>
            <Link href={localePath(locale, "/free-training")} className={buttonClass("flex-none", "lg")}>
              {d.cta.freeClass}
            </Link>
          </Reveal>
        </div>
      </section>

      <AudienceBlocks locale={locale} />
      <FindUs locale={locale}>
        <div className="mt-8 border-t border-ink/15 pt-6" data-print-hide="">
          <TrainedElsewhere locale={locale} />
        </div>
      </FindUs>
    </>
  );
}
