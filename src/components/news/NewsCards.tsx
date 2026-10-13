import Image from "next/image";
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

export function NewsCards({ locale, limit, posts }: Props) {
  const d = t(locale);
  const list = (posts ?? getPosts()).slice(0, limit);

  if (list.length === 0) return <p className="text-ink-soft">{d.news.empty}</p>;

  return (
    <RevealGroup className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
      {list.map((post) => (
        <RevealItem key={post.id}>
          {/* Posts are BG-only and live in the other root layout: link them directly and skip the prefetch (it would 404 from /en). */}
          <Link href={`/post/${post.slug}`} prefetch={false} className="group block">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-m)] bg-tide-mist/40">
              {post.cover ? (
                <Image
                  src={post.cover}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                />
              ) : (
                <div className="grid h-full place-items-center">
                  <Image src="/media/brand/mark.png" alt="" width={96} height={94} className="w-24 opacity-70" />
                </div>
              )}
            </div>
            <p className="mt-5 flex items-center gap-4 text-sm text-ink-faint">
              <time dateTime={post.published}>{formatDate(post.published, locale)}</time>
              <span>{d.news.minutes(post.minutesToRead)}</span>
            </p>
            <h3 lang="bg" className="mt-3 line-clamp-3 text-h3 transition-colors group-hover:text-tide-deep">{post.title}</h3>
            <p lang="bg" className="mt-3 line-clamp-2 text-ink-soft">{summary(post, 140)}</p>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
