import Link from "next/link";
import { newsCopy } from "@/content/news-pages";
import { categoryLabel, dateParts, excerptOf } from "@/lib/news-view";
import type { Post } from "@/lib/posts";
import type { Locale } from "@/lib/site";
import { Icon } from "../v25/Icon";

type Props = {
  locale: Locale;
  posts: readonly Post[];
  /** "Публикувано" before the date (seminar lists, where a title also holds event dates) */
  isDateLabelled?: boolean;
};

/**
 * One row per post under a hairline (concept 25 `.nrows`): the date and the category in the first
 * three columns, the title (at most three lines) and a line of the text from column four, the arrow
 * at the end. No row has a photograph: most posts have none, and one picture among plain rows
 * reads as a mistake; the featured post above keeps its cover. The whole row is the link. Posts exist only in Bulgarian: on /en the words are lang="bg"
 * and the links go to the BG URLs without a prefetch (they live in the other root layout).
 */
export function NewsRows({ locale, posts, isDateLabelled = false }: Props) {
  const lang = locale === "bg" ? undefined : "bg";
  return (
    <ul className="nrows rvl">
      {posts.map((post) => {
        return (
          <li key={post.id} className="nrow">
            <p className="nr-date">
              <time dateTime={post.published}>
                {isDateLabelled && `${newsCopy[locale].published} `}
                {dateParts(post.published, locale).full}
              </time>
              <span className="ncat">{categoryLabel(post, locale)}</span>
            </p>
            <div className="nr-tx">
              <h3 lang={lang}>
                <Link href={`/post/${post.slug}`} prefetch={false}>
                  {post.title}
                </Link>
              </h3>
              <p className="nex" lang={lang}>
                {excerptOf(post)}
              </p>
            </div>
            <span className="nr-ar">
              <Icon name="arrow" />
            </span>
          </li>
        );
      })}
    </ul>
  );
}
