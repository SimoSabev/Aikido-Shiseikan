import Link from "next/link";
import { ContactCard } from "@/components/ContactCard";
import { PageHero } from "@/components/PageHero";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";

type Props = { locale: Locale };

/**
 * Wix served a Members Area app shell here with no public content; this site has
 * no sign-in and no accounts, and the page says so. No invented member features.
 * OWNER-CONFIRM (Q50): whether the dojo wants a members area at all.
 */
const copy = {
  bg: {
    title: "За членовете на доджото",
    lead: "На този сайт няма вход и профили. Програмата и новините са отворени за всички, а за въпроси към главния инструктор ни пишете или се обадете.",
    photoAlt: "Празната слънчева зала на доджото със светли ивици по татамито",
    schedule: "Седмична програма",
    news: "Новини",
    contact: "Как да се свържете с нас",
  },
  en: {
    title: "For dojo members",
    lead: "This website has no sign-in and no profiles. The schedule and the news are open to everyone. For questions to the head instructor, write to us or call.",
    photoAlt: "The empty sunlit dojo hall with bright stripes across the tatami",
    schedule: "Weekly schedule",
    news: "News",
    contact: "How to reach us",
  },
} as const;

export function MembersPage({ locale }: Props) {
  const c = copy[locale];
  const linkClass = "inline-flex min-h-11 items-center font-semibold text-ai underline underline-offset-4";
  return (
    <>
      <PageHero photo="dojo-hall-warm-2" alt={c.photoAlt} focus="object-[50%_78%]" title={c.title} lead={c.lead} />
      <section className="pb-[var(--section)]" aria-labelledby="members-contact">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="members-contact" className="text-h3">
              {c.contact}
            </h2>
            <ul className="mt-5 space-y-1">
              <li>
                <Link href={localePath(locale, "/програма")} className={linkClass}>
                  {c.schedule}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/новини")} className={linkClass}>
                  {c.news}
                </Link>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-7">
            <ContactCard locale={locale} />
          </div>
        </div>
      </section>
    </>
  );
}
