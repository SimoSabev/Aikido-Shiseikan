import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { FreeClassLink } from "@/components/FreeClassLink";
import { isDocumentImage } from "@/lib/post-images";
import { publicImageSize } from "@/lib/image-size";
import type { Post } from "@/lib/posts";
import { formatDate, getPosts, renderPost } from "@/lib/posts";
import { t } from "@/lib/i18n";

type Props = { post: Post };

const FALLBACK_COVER = { width: 1600, height: 900 };
/** Titles longer than this set smaller than the usual H1 (some Wix titles are whole sentences). */
const LONG_TITLE = 70;

/** Most covers are posters, not photographs; a poster gets a plain description, a photo its own coverAlt. */
function coverAlt(post: Post): string {
  return post.coverAlt || `Плакат към публикацията: ${post.title}`;
}

/** The cover. A poster is a document: natural proportions on a paper-deep mat. A photograph is a plate. */
function Cover({ post }: { post: Post }) {
  const size = publicImageSize(post.cover) ?? FALLBACK_COVER;
  const alt = coverAlt(post);

  if (!isDocumentImage(post.cover)) {
    return (
      <figure className="mt-[var(--s-7)] max-w-[46rem]">
        <div className="plate">
          <div data-photo="">
            <Image src={post.cover} alt={alt} width={size.width} height={size.height} priority sizes="(min-width: 768px) 736px, 100vw" />
          </div>
        </div>
        {post.coverAlt && <figcaption className="plate-caption">{post.coverAlt}</figcaption>}
      </figure>
    );
  }

  return (
    <figure className="post-figure is-document mt-[var(--s-7)]">
      <div className="plate">
        <Image
          src={post.cover}
          alt={alt}
          width={size.width}
          height={size.height}
          priority
          sizes="(min-width: 768px) 736px, 100vw"
        />
      </div>
    </figure>
  );
}

function Neighbour({ post, direction }: { post: Post; direction: "older" | "newer" }) {
  const isOlder = direction === "older";
  return (
    <Link href={`/post/${post.slug}`} className={`group block border-t border-sumi py-5 ${isOlder ? "" : "sm:text-right"}`}>
      <span className={`flex items-center gap-2 font-ui text-[0.9375rem] text-ink-soft ${isOlder ? "" : "sm:justify-end"}`}>
        {isOlder && <ArrowLeft size={16} weight="light" aria-hidden />}
        {isOlder ? "По-стара публикация" : "По-нова публикация"}
        {!isOlder && <ArrowRight size={16} weight="light" aria-hidden />}
      </span>
      <span className="mt-2 line-clamp-3 block text-h3 underline-offset-4 group-hover:underline">{post.title}</span>
    </Link>
  );
}

/**
 * An article: a reading column of about 62ch in the serif, the date line in the sans, photographs
 * on mounted plates with captions, posters and flyers on paper-deep mats at natural size, older and
 * newer posts as text, and the one text link at the end.
 */
export function PostPage({ post }: Props) {
  const d = t("bg");
  const html = renderPost(post);
  const all = getPosts();
  const index = all.findIndex((p) => p.slug === post.slug);
  const newer = index > 0 ? all[index - 1] : undefined;
  const older = index < all.length - 1 ? all[index + 1] : undefined;
  const wasUpdated = post.updated.slice(0, 10) !== post.published.slice(0, 10);
  const isLongTitle = post.title.length > LONG_TITLE;

  return (
    <article className="pt-[calc(var(--header-h)+var(--s-6))] md:pt-[calc(var(--header-h)+2*var(--s-7))]">
      <header className="container-x">
        <div aria-hidden className="chapter-rule" />
        <div className="mt-[var(--s-5)] max-w-[46rem]">
          <Link href="/новини" className="group inline-flex min-h-11 items-center gap-2 font-ui font-semibold text-ai underline underline-offset-4 hover:text-ai-deep">
            <ArrowLeft size={18} weight="light" aria-hidden className="transition-transform duration-150 ease-[var(--ease-out)] group-hover:-translate-x-0.5" />
            {d.nav.news}
          </Link>
          <h1 className={`page-in mt-3 ${isLongTitle ? "text-h2" : "text-h1"}`}>{post.title}</h1>
          <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 font-ui text-[0.9375rem] text-ink-soft">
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

        {post.video ? (
          <video
            src={post.video}
            poster={post.cover || undefined}
            controls
            aria-label={post.title}
            playsInline
            preload="none"
            className="mt-[var(--s-7)] aspect-[16/9] w-full max-w-[46rem] border border-rule-soft bg-sumi object-cover"
          />
        ) : (
          post.cover && <Cover post={post} />
        )}
      </header>

      <div className="container-x pb-[var(--major)] pt-[var(--s-7)]">
        {/* First-party content migrated from the dojo's own Wix blog (see src/lib/posts.ts). */}
        <div className="prose-shiseikan post-body" dangerouslySetInnerHTML={{ __html: html }} />
      </div>

      {(older || newer) && (
        <nav aria-label="Други публикации" className="bg-washi-2 py-[var(--tight)]">
          <div className="container-x grid gap-x-12 sm:grid-cols-2">
            {older ? <Neighbour post={older} direction="older" /> : <span />}
            {newer && <Neighbour post={newer} direction="newer" />}
          </div>
        </nav>
      )}

      <FreeClassLink locale="bg">Първата тренировка е безплатна.</FreeClassLink>
    </article>
  );
}
