import Image from "next/image";
import Link from "next/link";
import { NewsCards } from "./NewsCards";
import { buttonClass } from "@/components/ui";
import type { Post } from "@/lib/posts";
import { formatDate, getPosts, renderPost } from "@/lib/posts";
import { t } from "@/lib/i18n";

type Props = { post: Post };

export function PostPage({ post }: Props) {
  const d = t("bg");
  const html = renderPost(post);
  const related = getPosts().filter((p) => p.slug !== post.slug).slice(0, 3);
  const wasUpdated = post.updated.slice(0, 10) !== post.published.slice(0, 10);

  return (
    <article>
      <header className="relative isolate overflow-hidden pb-12 pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+4.5rem)]">
        <div className="container-x max-w-4xl">
          <Link href="/новини" className="eyebrow hover:text-ink">
            {d.nav.news}
          </Link>
          <h1 className="mt-6 text-h1">{post.title}</h1>
          <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-ink-faint">
            <span>
              {d.news.published}: <time dateTime={post.published}>{formatDate(post.published, "bg")}</time>
            </span>
            {wasUpdated && (
              <span>
                Актуализирано: <time dateTime={post.updated}>{formatDate(post.updated, "bg")}</time>
              </span>
            )}
            <span>{d.news.minutes(post.minutesToRead)}</span>
          </p>
        </div>
      </header>

      {post.video ? (
        <div className="container-x max-w-5xl">
          <video
            src={post.video}
            poster={post.cover || undefined}
            controls
            playsInline
            preload="none"
            className="aspect-[16/9] w-full rounded-[var(--radius-l)] bg-ink object-cover"
          />
        </div>
      ) : (
        post.cover && (
          <div className="container-x max-w-5xl">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-l)] bg-tide-mist/40">
              <Image src={post.cover} alt="" fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-contain" />
            </div>
          </div>
        )
      )}

      <div className="container-x max-w-4xl py-16">
        {/* First-party content migrated from the dojo's own Wix blog (see src/lib/posts.ts). */}
        <div className="prose-shiseikan post-body mx-auto" dangerouslySetInnerHTML={{ __html: html }} />

        <aside className="mx-auto mt-16 flex max-w-[68ch] flex-col items-start gap-5 rounded-[var(--radius-l)] bg-ink p-8 text-white sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-h3">Първата тренировка е безплатна.</p>
          <Link href="/free-training" className={buttonClass("light", "flex-none")}>
            {d.cta.freeClass}
          </Link>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="border-t border-ink/8 py-[var(--section)]">
          <div className="container-x">
            <h2 className="text-h2">{d.cta.allNews}</h2>
            <div className="mt-12">
              <NewsCards locale="bg" posts={related} />
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
