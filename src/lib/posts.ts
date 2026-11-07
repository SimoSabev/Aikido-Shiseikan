import "server-only";
import { readdirSync } from "node:fs";
import { Marked } from "marked";
import { publicImageSize } from "./image-size";
import type { Post } from "./post-parse";
import { POSTS_DIR, WIX_POST_SLUGS, parsePostFile } from "./post-parse";
import { isDocumentImage } from "./post-images";

export type { Post } from "./post-parse";

function readPosts(): Post[] {
  const files = readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));
  const posts = files
    .map(parsePostFile)
    .filter((p) => !p.draft)
    .map((p) => p.post)
    .toSorted((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));
  const missing = WIX_POST_SLUGS.filter((slug) => !posts.some((p) => p.slug === slug));
  if (missing.length) throw new Error(`Wix posts missing or drafted (their addresses must keep working): ${missing.join(", ")}`);
  return posts;
}

let cache: Post[] | null = null;

/** All published posts, newest first (matches the Wix "FEED" order). Re-read on every call in dev. */
export function getPosts(): Post[] {
  if (process.env.NODE_ENV !== "production") return readPosts();
  cache ??= readPosts();
  return cache;
}

export function getPost(slug: string): Post | undefined {
  const wanted = slug.normalize("NFC");
  return getPosts().find((p) => p.slug === wanted);
}

const IMG_ONLY_PARAGRAPH = /<p>((?:\s*<img\s+[^>]*?\/?>)+)\s*<\/p>/g;
const IMG = /<img\s+([^>]*?)\/?>/g;
const attr = (attrs: string, name: string) => attrs.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? "";

const ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (ch) => ESCAPES[ch]);

/**
 * A gallery (two columns, `.pgal`) is written `{% gallery %}` … `{% /gallery %}` on their own
 * lines, as the admin's "Галерия" saves it. Before Markdown they become two marker tags with a
 * blank line on each side, so they stay HTML blocks of their own; after it, the wrapper.
 */
const GALLERY_TAGS = { "<pgal-open>": '<div class="pgal">', "<pgal-close>": "</div>" } as const;
function markGalleries(body: string): string {
  return body
    .replace(/^\{%\s*gallery\s*%\}[ \t]*$/gm, "<pgal-open>")
    .replace(/^\{%\s*\/gallery\s*%\}[ \t]*$/gm, "<pgal-close>")
    .replace(/^(<pgal-(?:open|close)>)\n(?=[^\n])/gm, "$1\n\n")
    .replace(/([^\n])\n(<pgal-(?:open|close)>)$/gm, "$1\n\n$2");
}

/** Raw HTML in a post body is shown as text, never run: only the gallery markers pass. */
const markdown = new Marked({
  gfm: true,
  renderer: {
    html: ({ text }) => (Object.hasOwn(GALLERY_TAGS, text.trim()) ? text : escapeHtml(text)),
  },
});

/**
 * One image as a reading-view figure (design v25, `.prose .pf` in v25/news.css), with its size
 * reserved. A poster or flyer is a document (`.pf.doc`: natural proportions on a soft mat); every
 * other image is a photograph. The alt text describes the picture; there is no visible caption.
 */
export function figureHtml(src: string, alt: string, isEager = false, isDocument = isDocumentImage(src)): string {
  const size = publicImageSize(src);
  const dims = size ? ` width="${size.width}" height="${size.height}"` : "";
  const loading = isEager ? "" : ` loading="lazy"`;
  return `<figure class="pf${isDocument ? " doc" : ""}"><img src="${src}" alt="${alt}"${dims}${loading} decoding="async"></figure>`;
}

/**
 * Post body → HTML. Content is first-party (the dojo's own posts, migrated from Wix or written in
 * the admin). Paragraphs that only hold images become figures; a gallery becomes a two-column
 * `.pgal`. A body image equal to the cover is dropped: the page shows the cover itself.
 */
export function renderPost(post: Post): string {
  const html = markdown
    .parse(markGalleries(post.body), { async: false })
    .replace(IMG_ONLY_PARAGRAPH, (_m, imgs: string) =>
      imgs.replace(IMG, (_i, attrs: string) => {
        const src = attr(attrs, "src");
        return post.cover && src === post.cover ? "" : figureHtml(src, attr(attrs, "alt"));
      }),
    )
    .replace(/<pgal-(?:open|close)>/g, (tag) => GALLERY_TAGS[tag as keyof typeof GALLERY_TAGS]);
  return post.cover ? html.trim() : html;
}

/** First paragraph as plain text — used when Wix had no excerpt/meta description. */
export function summary(post: Post, max = 160): string {
  const source = post.metaDescription || post.excerpt || post.body;
  const text = source
    .replace(/\{%[^%]*%\}/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/[#*_>\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…` : text;
}
