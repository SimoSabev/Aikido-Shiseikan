import { ChapterSplit } from "@/components/ChapterHead";
import { ContactCard } from "@/components/ContactCard";
import { FreeClassLink } from "@/components/FreeClassLink";
import { PageHero } from "@/components/PageHero";
import { TextLink } from "@/components/TextLink";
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

/** A plate of the empty hall hangs in the left margin; the contact facts follow as a ruled list. */
export function MembersPage({ locale }: Props) {
  const c = copy[locale];
  return (
    <>
      <PageHero
        title={c.title}
        lead={c.lead}
        plate={{ photo: "dojo-hall-warm-1", alt: c.photoAlt, focus: "object-[50%_75%]", aspect: "aspect-[3/2]", at: "left" }}
      />
      <section className="pb-[var(--major)]" aria-labelledby="members-contact">
        <div className="container-x">
          <ChapterSplit id="members-contact" title={c.contact}>
            <ContactCard locale={locale} />
            <div className="mt-6 flex flex-wrap gap-x-8">
              <TextLink href={localePath(locale, "/програма")}>{c.schedule}</TextLink>
              <TextLink href={localePath(locale, "/новини")}>{c.news}</TextLink>
            </div>
          </ChapterSplit>
        </div>
      </section>
      <FreeClassLink locale={locale} />
    </>
  );
}
