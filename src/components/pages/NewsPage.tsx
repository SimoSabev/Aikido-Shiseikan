import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { NewsCards } from "@/components/news/NewsCards";
import { getPosts } from "@/lib/posts";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";

type Props = { locale: Locale; category?: string };

const copy = {
  bg: {
    eyebrow: "Новини",
    title: "Айкидо Варна: новини и курсове",
    lead: "Курсове за начинаещи, нови групи и семинари в България и чужбина.",
    all: "Всички",
    seminars: "Семинари",
    catTitle: "Семинари",
    catLead: "Семинари, организирани и посетени от Шисейкан Айкидо Доджо.",
  },
  en: {
    eyebrow: "News",
    title: "News & courses",
    lead: "Beginners courses, new groups and seminars in Bulgaria and abroad. Posts are published in Bulgarian.",
    all: "All",
    seminars: "Seminars",
    catTitle: "Seminars",
    catLead: "Seminars organised and attended by Shiseikan Aikido Dojo.",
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
      <PageHero eyebrow={c.eyebrow} title={category ? c.catTitle : c.title} lead={category ? c.catLead : c.lead}>
        <nav aria-label={c.eyebrow} className="mt-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <Link
              key={f.href}
              href={f.href}
              aria-current={f.isActive ? "page" : undefined}
              className="inline-flex min-h-11 items-center rounded-[var(--radius-m)] px-5 text-sm ring-1 ring-ink/20 transition-[box-shadow,background-color,color] duration-150 hover:ring-ink/50 aria-[current=page]:bg-ink aria-[current=page]:text-white aria-[current=page]:ring-ink"
            >
              {f.label}
            </Link>
          ))}
        </nav>
      </PageHero>
      <section className="pb-[var(--section)]">
        <div className="container-x">
          {/* Posts exist only in Bulgarian — EN list links to the BG originals. */}
          <NewsCards locale="bg" posts={posts} />
        </div>
      </section>
    </>
  );
}
