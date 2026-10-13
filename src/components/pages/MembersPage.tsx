import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { buttonClass } from "@/components/ui";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";

type Props = { locale: Locale };

const copy = {
  bg: {
    eyebrow: "Членове",
    title: "За членовете на доджото",
    lead: "Информация за тренировки, семинари и такси получавате директно от главния инструктор. За въпроси се свържете с нас.",
    schedule: "Програма",
  },
  en: {
    eyebrow: "Members",
    title: "For dojo members",
    lead: "Training, seminar and fee information comes directly from the head instructor. Get in touch with any questions.",
    schedule: "Schedule",
  },
} as const;

/** Wix rendered a Members Area app shell here (no public content). URL kept for continuity. */
export function MembersPage({ locale }: Props) {
  const c = copy[locale];
  return (
    <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
      <div className="mt-10 flex flex-wrap gap-3 pb-[var(--section)]">
        <a href={dojo.phoneHref} className={buttonClass("primary")}>
          {dojo.phone}
        </a>
        <a href={`mailto:${dojo.email}`} className={buttonClass("ghost")}>
          {dojo.email}
        </a>
        <Link href={localePath(locale, "/програма")} className={buttonClass("ghost")}>
          {c.schedule}
        </Link>
      </div>
    </PageHero>
  );
}
