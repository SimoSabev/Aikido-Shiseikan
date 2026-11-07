import Link from "next/link";
import { pageHeads } from "@/content/heads";
import { newsCopy } from "@/content/news-pages";
import { NewsList } from "@/components/news/NewsList";
import { dateParts } from "@/lib/news-view";
import { getPosts } from "@/lib/posts";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { Icon } from "../v25/Icon";
import { PageHead } from "../v25/PageHead";

type Props = { locale: Locale; category?: string };

const CATEGORY_PATH = "/новини/categories/seminari";

/**
 * /новини and /новини/categories/seminari (concept 25 novini.html): the page head with the date
 * of the latest post and the count, then the latest post on a soft plane and the rest as rows.
 * The seminars category exists only in Bulgarian; the head links to it and back.
 */
export function NewsPage({ locale, category }: Props) {
  const c = newsCopy[locale];
  const posts = getPosts().filter((p) => !category || p.categories.includes(category));
  const latest = posts[0];
  const title = category ? c.catTitle : c.title;
  const crumbs = category ? [{ label: c.title, path: "/новини" }, { label: c.catTitle }] : [{ label: c.title }];
  const otherPath = category ? localePath(locale, "/новини") : locale === "bg" ? CATEGORY_PATH : undefined;

  const facts = (
    <>
      {latest && (
        <li>
          <Icon name="calendar" />
          <span>
            {c.latest}: <time dateTime={latest.published}>{dateParts(latest.published, locale).full}</time>
          </span>
        </li>
      )}
      <li>
        <Icon name="doc" />
        <span>{c.count(posts.length)}</span>
      </li>
      {otherPath && (
        <li>
          <Icon name="tag" />
          <Link href={otherPath}>{category ? c.allPosts : c.onlySeminars}</Link>
        </li>
      )}
    </>
  );

  return (
    <>
      <PageHead
        locale={locale}
        title={title}
        image={pageHeads.novini}
        crumbs={crumbs}
        lead={category ? c.catLead : c.lead}
        facts={facts}
        next={latest ? "var(--tint)" : undefined}
      />
      <NewsList locale={locale} posts={posts} />
    </>
  );
}
