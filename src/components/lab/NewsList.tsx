import Link from "next/link";
import { formatDate, getPosts, summary } from "@/lib/posts";
import { localePath } from "@/lib/site";

/** The latest posts as a plain dated list: date, title, one line. No cards, no covers. */
export function NewsList({ limit = 3 }: { limit?: number }) {
  const posts = getPosts().slice(0, limit);
  return (
    <ul className="mt-8 divide-y divide-ink/12 border-y border-ink/12">
      {posts.map((post) => (
        <li key={post.id}>
          <Link
            href={localePath("bg", `/post/${post.slug}`)}
            className="group grid gap-1 py-5 transition-colors duration-150 hover:bg-white md:grid-cols-[9rem_1fr] md:gap-8 md:px-3"
          >
            <time dateTime={post.published} className="text-[0.95rem] tabular-nums text-ink-faint md:pt-1">
              {formatDate(post.published, "bg")}
            </time>
            <span>
              <span className="block font-display text-h3 group-hover:text-ai">{post.title}</span>
              <span className="mt-2 block max-w-[70ch] text-ink-soft">{summary(post, 140)}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
