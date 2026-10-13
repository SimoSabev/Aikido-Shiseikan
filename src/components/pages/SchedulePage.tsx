import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Media";
import { NextClassChip } from "@/components/NextClassChip";
import { WeekSchedule } from "@/components/WeekSchedule";
import { buttonClass } from "@/components/ui";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

type Props = { locale: Locale };

const copy = {
  bg: {
    eyebrow: "Програма",
    title: "Седмична програма",
    lead: "В Шисейкан Айкидо Доджо предлагаме занимания за малки и големи, в удобни часове сутрин, вечер и през уикендите.",
    kidsTitle: "Малки деца",
    kidsText: "Вторник и четвъртък, 19:00-20:00. В неделя от 10:00 малките деца тренират заедно с възрастните.",
    adultsTitle: "Възрастни",
    adultsText:
      "Сутрешни тренировки във вторник и четвъртък от 7:00, вечерни във вторник, сряда и четвъртък от 20:00 и в събота от 10:00.",
    where: "Къде",
  },
  en: {
    eyebrow: "Schedule",
    title: "Weekly schedule",
    lead: "At Shiseikan Aikido Dojo we offer classes for young and old, at convenient times in the morning, evening and at weekends.",
    kidsTitle: "Young children",
    kidsText: "Tuesday and Thursday, 19:00-20:00. On Sunday from 10:00 the young children train together with adults.",
    adultsTitle: "Adults",
    adultsText:
      "Morning classes on Tuesday and Thursday from 7:00, evening classes on Tuesday, Wednesday and Thursday from 20:00, and Saturday from 10:00.",
    where: "Where",
  },
} as const;

export function SchedulePage({ locale }: Props) {
  const c = copy[locale];
  const d = t(locale);
  const addr = dojo.address[locale];
  const groups = [
    { id: "kids", title: c.kidsTitle, text: c.kidsText, photo: "kids-class-wide" as const },
    { id: "adults", title: c.adultsTitle, text: c.adultsText, photo: "seminar-practice-2" as const },
  ];

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
        <div className="mt-8">
          <NextClassChip locale={locale} />
        </div>
      </PageHero>

      <section className="pb-[var(--section)]">
        <div className="container-x">
          <WeekSchedule locale={locale} withCta />
        </div>
      </section>

      <section className="bg-white py-[var(--section)]">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {groups.map((g) => (
            <article key={g.id} id={g.id} className="reveal overflow-hidden rounded-[var(--radius-l)] bg-paper">
              <Photo name={g.photo} alt={g.title} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[16/10]" />
              <div className="p-8">
                <h2 className="text-h3">{g.title}</h2>
                <p className="mt-3 text-ink-soft">{g.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="container-x mt-14">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-[var(--radius-l)] bg-tide-mist/50 p-8">
            <div>
              <p className="eyebrow">{c.where}</p>
              <p className="mt-3 font-display text-h3">
                {addr.street}, {addr.city}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={dojo.mapsUrl} target="_blank" rel="noopener noreferrer" className={buttonClass("ghost")}>
                {d.cta.directions}
              </a>
              <Link href={localePath(locale, "/free-training")} className={buttonClass("primary")}>
                {d.cta.freeClass}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
