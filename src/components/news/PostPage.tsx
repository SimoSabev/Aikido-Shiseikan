import Image from "next/image";
import Link from "next/link";
import { pageHeads } from "@/content/heads";
import { postCopy } from "@/content/news-pages";
import { categoryLabel, coverPhoto, dateParts } from "@/lib/news-view";
import { publicImageSize } from "@/lib/image-size";
import type { Post } from "@/lib/posts";
import { figureHtml, optimizedImageUrl, renderPost } from "@/lib/posts";
import { Icon } from "../v25/Icon";
import { PageHead } from "../v25/PageHead";

type Props = { post: Post };

const FALLBACK_SIZE = { width: 1600, height: 1067 };
/** The video's still frame, resized: the browser shows it before anyone presses play. */
const POSTER_WIDTH = 1080;
const ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (ch) => ESCAPES[ch]);

/** A photograph or a video above the text, as wide as the page from column four (`.pcover`). */
function Cover({ post }: { post: Post }) {
  if (post.video) {
    return (
      <figure className="pcover">
        <video src={post.video} poster={post.cover ? optimizedImageUrl(post.cover, POSTER_WIDTH) : undefined} controls playsInline preload="none" aria-label={post.title} />
      </figure>
    );
  }
  const photo = coverPhoto(post);
  if (!photo) return null;
  const size = publicImageSize(photo) ?? FALLBACK_SIZE;
  return (
    <figure className="pcover">
      <Image
        src={photo}
        alt={post.coverAlt ?? ""}
        width={size.width}
        height={size.height}
        sizes="(max-width: 1000px) 100vw, 920px"
        loading="eager"
        fetchPriority="high"
      />
    </figure>
  );
}

/**
 * A post (concept 25 post.html): the shared page head with the title and its facts, a photographic
 * cover, the text in the reading column (a poster cover opens it as a document on a soft mat), and
 * the way back. The text is first-party, migrated from the dojo's own Wix blog (src/lib/posts.ts).
 */
export function PostPage({ post }: Props) {
  const hasPosterCover = Boolean(post.cover) && !post.video && !coverPhoto(post);
  const poster = hasPosterCover ? figureHtml(post.cover, escapeHtml(post.coverAlt ?? postCopy.posterAlt(post.title)), true, true) : "";
  // Nothing above the text (no cover photo, video or poster): its first image loads eagerly.
  const html = poster + renderPost(post, !poster && !post.video && !coverPhoto(post));

  const facts = (
    <>
      <li>
        <Icon name="calendar" />
        <time dateTime={post.published}>{dateParts(post.published, "bg").full}</time>
      </li>
      <li>
        <Icon name="clock" />
        <span>{postCopy.minutes(post.minutesToRead)}</span>
      </li>
      <li>
        <Icon name="tag" />
        <span>{categoryLabel(post, "bg")}</span>
      </li>
    </>
  );

  return (
    <>
      <PageHead locale="bg" title={post.title} image={pageHeads.novini} crumbs={[{ label: postCopy.crumb, path: "/новини" }]} facts={facts} className="pp" />
      <article className="sec bl post" aria-labelledby="h1">
        <Cover post={post} />
        <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        <div className="pend">
          <div className="pend-a">
            <Link className="ln" href="/новини">
              {postCopy.back}
              <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
