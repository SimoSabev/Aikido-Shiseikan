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

/** The concept's document mark for the post count (not in the shared Icon set). */
function DocIcon() {
  return (
    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M7 3.5h7l4 4v13H7zM14 3.5v4h4M10 12.5h5M10 16h5" />
    </svg>
  );
}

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
        <DocIcon />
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
        className={latest ? "nfh" : undefined}
      />
      <NewsList locale={locale} posts={posts} />
    </>
  );
}
