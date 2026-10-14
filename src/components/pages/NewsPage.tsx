import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { NewsList } from "@/components/news/NewsList";
import { getPosts } from "@/lib/posts";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";

type Props = { locale: Locale; category?: string };

const copy = {
  bg: {
    title: "Айкидо Варна: новини и курсове",
    lead: "Курсове за начинаещи, нови групи и семинари в България и чужбина.",
    photoAlt: "Черно-бяло хвърляне в айкидо, партньорът е във въздуха",
    nav: "Филтър на новините",
    all: "Всички",
    seminars: "Семинари",
    catTitle: "Семинари",
    catLead: "Семинари, организирани и посетени от Шисейкан Айкидо Доджо.",
    catPhotoAlt: "Дълга редица практикуващи в сейза на семинар, черно-бяла снимка",
  },
  en: {
    title: "News & courses",
    lead: "Beginners courses, new groups and seminars in Bulgaria and abroad. Posts are published in Bulgarian.",
    photoAlt: "A black and white aikido throw, the partner in mid-air",
    nav: "News filter",
    all: "All",
    seminars: "Seminars",
    catTitle: "Seminars",
    catLead: "Seminars organised and attended by Shiseikan Aikido Dojo.",
    catPhotoAlt: "A long row of practitioners sitting in seiza at a seminar, black and white photograph",
  },
} as const;

export function NewsPage({ locale, category }: Props) {
  const c = copy[locale];
  const posts = getPosts().filter((p) => !category || p.categories.includes(category));
  const filters = [
    { href: localePath(locale, "/новини"), label: c.all, isActive: !category },
    ...(locale === "bg"
      ? [{ href: "/новини/categories/seminari", label: c.seminars, isActive: category === "seminari" }]
      : []),
  ];

  return (
    <>
      <PageHero
        photo={category ? "seminar-seiza-bw" : "hero-throw-bw-2"}
        alt={category ? c.catPhotoAlt : c.photoAlt}
        focus={category ? "object-[30%_55%]" : "object-[48%_50%]"}
        title={category ? c.catTitle : c.title}
        lead={category ? c.catLead : c.lead}
      >
        {filters.length > 1 && (
          <nav aria-label={c.nav} className="mt-7 flex flex-wrap gap-x-6">
            {filters.map((f) => (
              <Link
                key={f.href}
                href={f.href}
                aria-current={f.isActive ? "page" : undefined}
                className="inline-flex min-h-11 items-center px-1 font-ui text-base font-medium text-ink-soft underline-offset-[6px] transition-colors hover:text-ink hover:underline aria-[current=page]:text-ink aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:decoration-hanko"
              >
                {f.label}
              </Link>
            ))}
          </nav>
        )}
      </PageHero>
      <section className="pb-[var(--major)]" aria-label={category ? c.catTitle : c.title}>
        <div className="container-x">
          <NewsList locale={locale} posts={posts} hasFeatured />
        </div>
      </section>
    </>
  );
}
