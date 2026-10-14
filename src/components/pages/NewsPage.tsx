import Link from "next/link";
import { FreeClassLink } from "@/components/FreeClassLink";
import { PageHero } from "@/components/PageHero";
import type { HeadPlate } from "@/components/PageHero";
import { NewsList } from "@/components/news/NewsList";
import { getPosts } from "@/lib/posts";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";

type Props = { locale: Locale; category?: string };

const copy = {
  bg: {
    title: "Айкидо Варна: новини и курсове",
    lead: "Курсове за начинаещи, нови групи и семинари в България и чужбина.",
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
    nav: "News filter",
    all: "All",
    seminars: "Seminars",
    catTitle: "Seminars",
    catLead: "Seminars organised and attended by Shiseikan Aikido Dojo.",
    catPhotoAlt: "A long row of practitioners sitting in seiza at a seminar, black and white photograph",
  },
} as const;

/** The index is pure type; the seminars category hangs one plate in the margin. */
export function NewsPage({ locale, category }: Props) {
  const c = copy[locale];
  const posts = getPosts().filter((p) => !category || p.categories.includes(category));
  const filters = [
    { href: localePath(locale, "/новини"), label: c.all, isActive: !category },
    ...(locale === "bg" ? [{ href: "/новини/categories/seminari", label: c.seminars, isActive: category === "seminari" }] : []),
  ];
  const plate: HeadPlate | undefined = category
    ? { photo: "seminar-seiza-bw", alt: c.catPhotoAlt, focus: "object-[30%_55%]", aspect: "aspect-[3/2]", at: "right" }
    : undefined;

  return (
    <>
      <PageHero title={category ? c.catTitle : c.title} lead={category ? c.catLead : c.lead} plate={plate}>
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
      <section aria-label={category ? c.catTitle : c.title}>
        <div className="container-x">
          <NewsList locale={locale} posts={posts} />
        </div>
      </section>
      <FreeClassLink locale={locale} />
    </>
  );
}
