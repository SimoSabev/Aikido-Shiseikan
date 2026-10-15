import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import type { Post } from "@/lib/posts";
import { formatDate, getPosts, summary } from "@/lib/posts";
import type { Locale } from "@/lib/site";
import { t } from "@/lib/i18n";

type Props = {
  locale: Locale;
  limit?: number;
  posts?: Post[];
  /** Print "Публикувано" above the date (seminar lists, where a title also holds event dates). */
  isDateLabelled?: boolean;
  /** Lines of excerpt under each title. */
  excerptLines?: 1 | 2;
  /** Heading level of the titles: h3 under a chapter heading, h2 on a page that has none. */
  headingAs?: "h2" | "h3";
};

/**
 * Posts as a typographic ruled list: date, title, a line or two of the text. No thumbnails (the
 * covers are posters, which are documents and live inside their own post). Posts exist only in
 * Bulgarian, so titles and excerpts are marked lang="bg" and always link to the BG URLs.
 */
export function NewsRows({ locale, limit, posts, isDateLabelled = false, excerptLines = 1, headingAs: Heading = "h3" }: Props) {
  const d = t(locale);
  const list = (posts ?? getPosts()).slice(0, limit);

  if (list.length === 0) return <p className="text-ink-soft">{d.news.empty}</p>;

  return (
    <RevealGroup as="ol" className="border-t border-sumi">
      {list.map((post) => (
        <RevealItem key={post.id} className="border-b border-rule">
          {/* Posts are BG-only and live in the other root layout: link them directly and skip the prefetch (it would 404 from /en). */}
          <Link href={`/post/${post.slug}`} prefetch={false} className="group grid gap-x-8 gap-y-1 py-5 md:grid-cols-[11rem_1fr]">
            <time dateTime={post.published} className="font-ui text-[0.9375rem] text-ink-soft md:pt-1.5">
              {isDateLabelled && <span className="block">{d.news.published}</span>}
              {formatDate(post.published, locale)}
            </time>
            <div>
              <Heading lang="bg" className="max-w-[40ch] text-h3 underline-offset-4 group-hover:underline">
                {post.title}
              </Heading>
              <p lang="bg" className={`mt-1 max-w-[62ch] text-ink-soft ${excerptLines === 2 ? "line-clamp-2" : "line-clamp-1"}`}>
                {summary(post, excerptLines === 2 ? 170 : 140)}
              </p>
            </div>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
