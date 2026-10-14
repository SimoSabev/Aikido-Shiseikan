import { PageHero } from "@/components/PageHero";
import { TextLink } from "@/components/TextLink";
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
      <section className="pb-[var(--major)]" aria-label={c.title}>
        <div className="container-x">
          <div className="flex max-w-[46rem] flex-wrap gap-x-8">
            <TextLink href={localePath(locale, "/webinar-registration")}>{c.seminars}</TextLink>
            <TextLink href={localePath(locale, "/новини")}>{c.news}</TextLink>
          </div>
          <p className="mt-8 text-ink-soft">
            {c.callLead}{" "}
            <a href={dojo.phoneHref} className="inline-block py-2 font-semibold text-ai underline underline-offset-4">
              {dojo.phone}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
