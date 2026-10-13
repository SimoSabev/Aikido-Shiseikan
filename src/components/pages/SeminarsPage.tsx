import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Media";
import { NewsCards } from "@/components/news/NewsCards";
import { buttonClass } from "@/components/ui";
import { getPosts } from "@/lib/posts";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";

type Props = { locale: Locale };

const copy = {
  bg: {
    eyebrow: "Семинари",
    title: "Семинари на Шисейкан Варна",
    lead: "Шисейкан Айкидо доджо Варна е активен организатор и участник в множество семинари.",
    featured: "Годишен летен семинар",
    featuredText:
      "Всяко лято доджото посреща гости от цял свят с инструктори от Aikido World Alliance: Шихан Андрю Сато (7-ми Дан Айкикай), Леонардо Х. Саканаши (6-ти Дан Айкикай) и Тодор Гетов (6-ти Дан Айкикай).",
    read: "Прочетете за семинара 2026",
    more: "Всички семинари",
  },
  en: {
    eyebrow: "Seminars",
    title: "Shiseikan Varna seminars",
    lead: "Shiseikan Aikido Dojo Varna organises and takes part in many seminars.",
    featured: "Annual summer seminar",
    featuredText:
      "Every summer the dojo welcomes guests from around the world with Aikido World Alliance instructors: Shihan Andrew Sato (7th Dan Aikikai), Leonardo H. Sakanashi (6th Dan Aikikai) and Todor Getov (6th Dan Aikikai).",
    read: "Read about the 2026 seminar (BG)",
    more: "All seminars",
  },
} as const;

const SUMMER_POST = "годишен-летен-семинар-по-айкидо-варна-българия";

export function SeminarsPage({ locale }: Props) {
  const c = copy[locale];
  const seminarPosts = getPosts().filter((p) => p.categories.includes("seminari") || /семинар/i.test(p.title));
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.lead} />

      <section className="pb-[var(--section)]">
        <div className="container-x grid items-center gap-10 overflow-hidden rounded-[var(--radius-l)] bg-white ring-1 ring-ink/8 lg:grid-cols-2">
          <Photo
            name="seminar-group-1"
            alt={locale === "bg" ? "Участници в международен семинар по айкидо във Варна" : "Participants at an international aikido seminar in Varna"}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[4/3] h-full"
          />
          <div className="p-8 lg:p-12">
            <p className="eyebrow">Aikido World Alliance</p>
            <h2 className="mt-4 text-h2">{c.featured}</h2>
            <p className="mt-5 text-ink-soft">{c.featuredText}</p>
            <Link href={`/post/${SUMMER_POST}`} className={buttonClass("primary", "mt-8")}>
              {c.read}
            </Link>
          </div>
        </div>
      </section>

      <section className="pb-[var(--section)]">
        <div className="container-x">
          <h2 className="reveal text-h2">{c.more}</h2>
          <div className="mt-12">
            <NewsCards locale="bg" posts={seminarPosts} />
          </div>
          <Link href={localePath(locale, "/новини")} className={buttonClass("ghost", "mt-12")}>
            {locale === "bg" ? "Всички новини" : "All news"}
          </Link>
        </div>
      </section>
    </>
  );
}
