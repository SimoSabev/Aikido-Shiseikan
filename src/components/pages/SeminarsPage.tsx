import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Media";
import { NewsList } from "@/components/news/NewsList";
import { buttonClass } from "@/components/ui";
import { getPosts } from "@/lib/posts";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";

type Props = { locale: Locale };

/**
 * Seminars and camps come from the posts only; each post's own date is printed
 * and no event date is invented. No Event JSON-LD: the June 2026 camp is past
 * and no future dated event exists.
 * OWNER-CONFIRM (Q17): dates and fee of the next summer camp.
 * OWNER-CONFIRM (Q10): permission to repeat the visiting shihan's names and ranks.
 */
const copy = {
  bg: {
    title: "Семинари на Шисейкан Варна",
    lead: "Шисейкан Айкидо доджо Варна е активен организатор и участник в множество семинари.",
    photoAlt: "Черно-бяло хвърляне в айкидо, партньорът идва насреща",
    featured: "Годишен летен семинар",
    featuredText:
      "Всяко лято доджото посреща гости от цял свят с инструктори от Aikido World Alliance: Шихан Андрю Сато (7-ми Дан Айкикай), Леонардо Х. Саканаши (6-ти Дан Айкикай) и Тодор Гетов (6-ти Дан Айкикай).",
    groupAlt: "Участници в международен семинар по айкидо във Варна",
    read: "Прочетете за семинара 2026",
    more: "Семинари и лагери в новините",
    allNews: "Всички новини",
  },
  en: {
    title: "Shiseikan Varna seminars",
    lead: "Shiseikan Aikido Dojo Varna organises and takes part in many seminars.",
    photoAlt: "A black and white aikido throw with the partner coming in",
    featured: "Annual summer seminar",
    featuredText:
      "Every summer the dojo welcomes guests from around the world with Aikido World Alliance instructors: Shihan Andrew Sato (7th Dan Aikikai), Leonardo H. Sakanashi (6th Dan Aikikai) and Todor Getov (6th Dan Aikikai).",
    groupAlt: "Participants at an international aikido seminar in Varna",
    read: "Read about the 2026 seminar (BG)",
    more: "Seminars and camps in the news",
    allNews: "All news",
  },
} as const;

const SUMMER_POST = "годишен-летен-семинар-по-айкидо-варна-българия";
const SEMINAR_WORDS = /семинар|лагер/i;

export function SeminarsPage({ locale }: Props) {
  const c = copy[locale];
  const seminarPosts = getPosts().filter((p) => p.categories.includes("seminari") || SEMINAR_WORDS.test(`${p.title} ${p.excerpt}`));

  return (
    <>
      <PageHero photo="throw-bw-6" alt={c.photoAlt} focus="object-[50%_55%]" title={c.title} lead={c.lead} />

      <section className="pb-14 md:pb-20" aria-labelledby="summer-seminar">
        <div className="container-x grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
          <Photo
            name="seminar-group-1"
            alt={c.groupAlt}
            sizes="(min-width: 1320px) 760px, (min-width: 1024px) 58vw, 100vw"
            className="aspect-[2/1] rounded-[var(--radius-m)] lg:col-span-7"
          />
          <div className="lg:col-span-5">
            <h2 id="summer-seminar" className="text-h2">
              {c.featured}
            </h2>
            <p className="mt-5 text-ink-soft">{c.featuredText}</p>
            <Link href={`/post/${SUMMER_POST}`} prefetch={false} className={buttonClass("ghost", "mt-7")}>
              {c.read}
            </Link>
          </div>
        </div>
      </section>

      <section className="pb-[var(--section)]" aria-labelledby="seminar-list">
        <div className="container-x">
          <h2 id="seminar-list" className="mb-8 text-h2">
            {c.more}
          </h2>
          <NewsList locale={locale} posts={seminarPosts} isDateLabelled />
          <Link href={localePath(locale, "/новини")} className="mt-10 inline-flex min-h-11 items-center font-semibold text-ai underline underline-offset-4">
            {c.allNews}
          </Link>
        </div>
      </section>
    </>
  );
}
