import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { buttonClass } from "@/components/ui";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";

type Props = { locale: Locale };

/**
 * Wix Events pages (/event-list, /events-page): the app never held an event.
 * No Event JSON-LD: the June 2026 camp is past and no new dated event exists.
 * OWNER-CONFIRM (Q17): dates and fee of the next international summer camp.
 */
const copy = {
  bg: {
    title: "Събития",
    lead: "В момента няма обявени събития. Курсовете и семинарите обявяваме в новините.",
    photoAlt: "Практикуващи на светлото татами, единият е хвърлил партньора си",
    callLead: "Въпроси? Обадете се на",
    news: "Новини",
    seminars: "Семинари",
  },
  en: {
    title: "Events",
    lead: "There are no events announced at the moment. We announce courses and seminars in the news.",
    photoAlt: "Two people practising on the bright tatami, one has thrown his partner",
    callLead: "Questions? Call",
    news: "News",
    seminars: "Seminars",
  },
} as const;

export function EventsPage({ locale }: Props) {
  const c = copy[locale];
  return (
    <>
      <PageHero photo="adults-practice-3" alt={c.photoAlt} focus="object-[45%_60%]" title={c.title} lead={c.lead} />
      <section className="pb-[var(--section)]" aria-label={c.title}>
        <div className="container-x">
          <div className="flex max-w-[46rem] flex-wrap gap-3">
            <Link href={localePath(locale, "/webinar-registration")} className={buttonClass("ghost")}>
              {c.seminars}
            </Link>
            <Link href={localePath(locale, "/новини")} className={buttonClass("ghost")}>
              {c.news}
            </Link>
          </div>
          <p className="mt-8 text-ink-soft">
            {c.callLead}{" "}
            <a href={dojo.phoneHref} className="inline-block whitespace-nowrap py-2 font-semibold text-ai underline underline-offset-4">
              {dojo.phone}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
