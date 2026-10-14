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
};

/**
 * The latest posts as a typographic ruled list: date, title, one line of the text. No thumbnails
 * (the covers are posters, which are documents and live inside their own post).
 */
export function NewsRows({ locale, limit, posts }: Props) {
  const d = t(locale);
  const list = (posts ?? getPosts()).slice(0, limit);

  if (list.length === 0) return <p className="text-ink-soft">{d.news.empty}</p>;

  return (
    <RevealGroup as="ol" className="border-t border-sumi">
      {list.map((post) => (
        <RevealItem key={post.id} className="border-b border-rule">
          {/* Posts are BG-only and live in the other root layout: link them directly and skip the prefetch (it would 404 from /en). */}
          <Link href={`/post/${post.slug}`} prefetch={false} className="group grid gap-x-8 gap-y-1 py-5 md:grid-cols-[10rem_1fr]">
            <time dateTime={post.published} className="font-ui text-[0.9375rem] text-ink-soft md:pt-1.5">
              {formatDate(post.published, locale)}
            </time>
            <div>
              <h3 lang="bg" className="text-h3 underline-offset-4 group-hover:underline">
                {post.title}
              </h3>
              <p lang="bg" className="mt-1 line-clamp-1 text-ink-soft">
                {summary(post, 140)}
              </p>
            </div>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
