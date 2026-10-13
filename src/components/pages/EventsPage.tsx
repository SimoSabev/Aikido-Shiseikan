import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { buttonClass } from "@/components/ui";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";

type Props = { locale: Locale };

const copy = {
  bg: {
    eyebrow: "Събития",
    title: "Няма събития в момента.",
    lead: "Следете новините за предстоящи семинари и курсове.",
    news: "Новини",
    seminars: "Семинари",
  },
  en: {
    eyebrow: "Events",
    title: "No events at the moment",
    lead: "Follow our news for upcoming seminars and courses.",
    news: "News",
    seminars: "Seminars",
  },
} as const;

/** Wix Events pages (/event-list, /events-page) — the app had no events. */
export function EventsPage({ locale }: Props) {
  const c = copy[locale];
  return (
    <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
      <div className="mt-10 flex flex-wrap gap-3 pb-[var(--section)]">
        <Link href={localePath(locale, "/webinar-registration")} className={buttonClass("primary")}>
          {c.seminars}
        </Link>
        <Link href={localePath(locale, "/новини")} className={buttonClass("ghost")}>
          {c.news}
        </Link>
      </div>
    </PageHero>
  );
}
