import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CaretLeft } from "@phosphor-icons/react/dist/ssr";
import { buttonClass } from "@/components/ui";
import { publicImageSize } from "@/lib/image-size";
import type { Post } from "@/lib/posts";
import { formatDate, getPosts, renderPost } from "@/lib/posts";
import { t } from "@/lib/i18n";

type Props = { post: Post };

const FALLBACK_COVER = { width: 1600, height: 900 };

/** Most covers are posters, not photographs; a poster gets a plain description, a photo its own coverAlt. */
function coverAlt(post: Post): string {
  return post.coverAlt || `Плакат към публикацията: ${post.title}`;
}

function Neighbour({ post, direction }: { post: Post; direction: "older" | "newer" }) {
  const isOlder = direction === "older";
  return (
    <Link
      href={`/post/${post.slug}`}
      className={`group block border-t border-ink/25 py-5 ${isOlder ? "" : "sm:text-right"}`}
    >
      <span className={`flex items-center gap-2 text-sm font-semibold text-ink-soft ${isOlder ? "" : "sm:justify-end"}`}>
        {isOlder && <ArrowLeft size={16} weight="bold" aria-hidden />}
        {isOlder ? "По-стара публикация" : "По-нова публикация"}
        {!isOlder && <ArrowRight size={16} weight="bold" aria-hidden />}
      </span>
      <span className="mt-2 line-clamp-3 block font-display text-h3 transition-colors group-hover:text-ai">{post.title}</span>
    </Link>
  );
}

export function PostPage({ post }: Props) {
  const d = t("bg");
  const html = renderPost(post);
  const all = getPosts();
  const index = all.findIndex((p) => p.slug === post.slug);
  const newer = index > 0 ? all[index - 1] : undefined;
  const older = index < all.length - 1 ? all[index + 1] : undefined;
  const wasUpdated = post.updated.slice(0, 10) !== post.published.slice(0, 10);
  const cover = post.cover ? (publicImageSize(post.cover) ?? FALLBACK_COVER) : null;

  return (
    <article className="bg-washi pt-[var(--header-h)]">
      <header className="container-x pt-6 md:pt-10">
        <div className="max-w-[46rem]">
          <Link href="/новини" className="inline-flex min-h-11 items-center gap-1 font-semibold text-ai underline-offset-4 hover:underline">
            <CaretLeft size={16} weight="bold" aria-hidden />
            {d.nav.news}
          </Link>
          <h1 className="mt-3 text-h2">{post.title}</h1>
          <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-ink-soft">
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

      {(post.video || cover) && (
        <div className="container-x mt-8">
          {post.video ? (
            <video
              src={post.video}
              poster={post.cover || undefined}
              controls
              aria-label={post.title}
              playsInline
              preload="none"
              className="aspect-[16/9] w-full max-w-[46rem] rounded-[var(--radius-m)] bg-ink object-cover"
            />
          ) : (
            cover && (
              <Image
                src={post.cover}
                alt={coverAlt(post)}
                width={cover.width}
                height={cover.height}
                priority
                sizes="(min-width: 768px) 736px, 100vw"
                className="h-auto max-h-[70svh] w-auto max-w-full rounded-[var(--radius-m)] ring-1 ring-ink/10"
              />
            )
          )}
        </div>
      )}

      <div className="container-x pb-16 pt-10 md:pt-12">
        {/* First-party content migrated from the dojo's own Wix blog (see src/lib/posts.ts). */}
        <div className="prose-shiseikan post-body" dangerouslySetInnerHTML={{ __html: html }} />

        <aside className="mt-14 max-w-[68ch] border-t border-ink/25 pt-6" aria-label={d.cta.freeClass}>
          <p className="font-display text-h3">Първата тренировка е безплатна.</p>
          <Link href="/free-training" className={buttonClass("primary", "mt-5", "lg")}>
            {d.cta.freeClass}
          </Link>
        </aside>
      </div>

      {(older || newer) && (
        <nav aria-label="Други публикации" className="border-t border-ink/12 bg-white py-10 md:py-14">
          <div className="container-x grid gap-x-12 sm:grid-cols-2">
            {older ? <Neighbour post={older} direction="older" /> : <span />}
            {newer && <Neighbour post={newer} direction="newer" />}
          </div>
          <div className="container-x mt-4">
            <Link href="/новини" className="inline-flex min-h-11 items-center font-semibold text-ai underline underline-offset-4">
              {d.cta.allNews}
            </Link>
          </div>
        </nav>
      )}
    </article>
  );
}
