import "server-only";
import { readdirSync } from "node:fs";
import { Marked, type Tokens } from "marked";
import { escapeHtml, stripMarkdocTags } from "./html";
import { IMAGE_QUALITY, IMAGE_WIDTHS } from "./image-config";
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

/** A path on this site ("/media/…"), never "//host" or "/\host" (browsers read both as another host). */
const isSameOriginPath = (url: string): boolean => /^\/(?![/\\])/.test(url);

/** Link targets a post may use: the web, mail, phone, a page of this site, a heading on the page. */
const isAllowedHref = (url: string): boolean => /^(?:https?:|mailto:|tel:)/i.test(url) || isSameOriginPath(url) || url.startsWith("#");

/** Marked's own URL encoding (spaces and Cyrillic percent-encoded, existing escapes kept); null if malformed. */
function encodeUrl(url: string): string | null {
  try {
    return encodeURI(url).replace(/%25/g, "%");
  } catch {
    return null;
  }
}

/**
 * A gallery (two columns, `.pgal`) is written `{% gallery %}` … `{% /gallery %}` on their own
 * lines, as the admin's "Галерия" saves it. Before Markdown they become two marker tags with a
 * blank line on each side, so they stay HTML blocks of their own; after it, the wrapper. A marker
 * without its partner (an open inside an open gallery, a close with none open, an open never
 * closed) is dropped, so the page always gets whole `<div>`s.
 */
const GALLERY_OPEN = /^\{%\s*gallery\s*%\}[ \t]*$/;
const GALLERY_CLOSE = /^\{%\s*\/gallery\s*%\}[ \t]*$/;
const GALLERY_TAGS = { "<pgal-open>": '<div class="pgal">', "<pgal-close>": "</div>" } as const;
type GalleryMarker = keyof typeof GALLERY_TAGS;
const isGalleryMarker = (s: string): s is GalleryMarker => Object.hasOwn(GALLERY_TAGS, s);

function markGalleries(body: string): string {
  const lines = body.split("\n");
  const marks = new Map<number, GalleryMarker>();
  let openAt = -1;
  lines.forEach((line, i) => {
    if (GALLERY_OPEN.test(line) && openAt < 0) {
      openAt = i;
    } else if (GALLERY_CLOSE.test(line) && openAt >= 0) {
      marks.set(openAt, "<pgal-open>").set(i, "<pgal-close>");
      openAt = -1;
    }
  });
  const isUnmatched = (line: string) => GALLERY_OPEN.test(line) || GALLERY_CLOSE.test(line);
  return lines
    .map((line, i) => marks.get(i) ?? (isUnmatched(line) ? "" : line))
    .join("\n")
    .replace(/^(<pgal-(?:open|close)>)\n(?=[^\n])/gm, "$1\n\n")
    .replace(/([^\n])\n(<pgal-(?:open|close)>)$/gm, "$1\n\n$2");
}

/**
 * Raw HTML in a post body is shown as text, never run: only the gallery markers pass (one typed
 * into the text by hand is escaped first, so only markGalleries makes them). A link keeps its
 * text but loses the link unless its target is allowed; an image must be a file on this site,
 * otherwise only its alt text shows. Every attribute is escaped.
 */
const markdown = new Marked({
  gfm: true,
  renderer: {
    html: ({ text }) => (isGalleryMarker(text.trim()) ? text : escapeHtml(text)),
    link({ href, title, tokens }: Tokens.Link) {
      const text = this.parser.parseInline(tokens);
      const url = isAllowedHref(href) ? encodeUrl(href) : null;
      if (url === null) return text;
      return `<a href="${escapeHtml(url)}"${title ? ` title="${escapeHtml(title)}"` : ""}>${text}</a>`;
    },
    image({ href, title, text, tokens }: Tokens.Image) {
      const alt = tokens ? this.parser.parseInline(tokens, this.parser.textRenderer) : text;
      const src = isSameOriginPath(href) ? encodeUrl(href) : null;
      if (src === null) return escapeHtml(alt);
      return `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}"${title ? ` title="${escapeHtml(title)}"` : ""}>`;
    },
  },
});

const IMG_ONLY_PARAGRAPH = /<p>((?:\s*<img\s+[^>]*?\/?>)+)\s*<\/p>/g;
const IMG = /<img\s+([^>]*?)\/?>/g;
const UNESCAPES: Record<string, string> = { "&lt;": "<", "&gt;": ">", "&quot;": '"', "&amp;": "&" };
/** An attribute the renderer above wrote, back to its plain value. */
const attr = (attrs: string, name: string) =>
  (attrs.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? "").replace(/&(?:lt|gt|quot|amp);/g, (e) => UNESCAPES[e]);

/** Figures in the reading column, and the half-width ones of a gallery (one column on phones). */
const SIZES = "(max-width:1000px) 100vw, 920px";
const GALLERY_SIZES = "(max-width:760px) 100vw, 450px";

/** A post image through the Next image optimizer (same origin, so the CSP allows it). */
export function optimizedImageUrl(src: string, width: number): string {
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${IMAGE_QUALITY}`;
}

/** The optimizer widths up to the natural width (never upscaled), or the smallest one. */
function widthsFor(natural: number): number[] {
  const fit = IMAGE_WIDTHS.filter((w) => w <= natural);
  return fit.length ? fit : [IMAGE_WIDTHS[0]];
}

/** The renderer hands over src percent-encoded; the file lookup needs the plain path. */
function plainSrc(src: string): string {
  try {
    return decodeURI(src);
  } catch {
    return src;
  }
}

export interface FigureOptions {
  /** The first image of a page with nothing above the text: it loads at once. */
  isEager?: boolean;
  /** A poster or flyer (`.pf.doc`); by default decided from the file name. */
  isDocument?: boolean;
  /** Half width, in a two-column `.pgal`. */
  inGallery?: boolean;
}

/**
 * One image as a reading-view figure (design v25, `.prose .pf` in v25/news.css), with its size
 * reserved. A poster or flyer is a document (`.pf.doc`: natural proportions on a soft mat); every
 * other image is a photograph. The alt text is plain text (escaped here) and describes the
 * picture; there is no visible caption. A file under /media is served resized (srcset through the
 * optimizer, WebP or AVIF) instead of its multi-MB original; only the first image of a page loads
 * eagerly. A src that is not a path on this site gives no figure at all.
 */
export function figureHtml(src: string, alt: string, { isEager = false, isDocument = isDocumentImage(src), inGallery = false }: FigureOptions = {}): string {
  if (!isSameOriginPath(src)) return "";
  const loading = isEager ? "" : ` loading="lazy" decoding="async"`;
  return `<figure class="pf${isDocument ? " doc" : ""}"><img ${sourceAttrs(src, inGallery ? GALLERY_SIZES : SIZES)} alt="${escapeHtml(alt)}"${loading}></figure>`;
}

/** src, srcset, sizes and the reserved size of a known file; the plain src of anything else. */
function sourceAttrs(src: string, sizes: string): string {
  const size = publicImageSize(src);
  if (!size) return `src="${escapeHtml(encodeURI(src))}"`;
  const widths = widthsFor(size.width);
  const srcset = widths.map((w) => `${optimizedImageUrl(src, w)} ${w}w`).join(", ");
  const largest = optimizedImageUrl(src, widths[widths.length - 1]);
  return `src="${escapeHtml(largest)}" srcset="${escapeHtml(srcset)}" sizes="${sizes}" width="${size.width}" height="${size.height}"`;
}

/**
 * Post body → HTML. Content is first-party (the dojo's own posts, migrated from Wix or written in
 * the admin) and still handled as untrusted (see `markdown`). Paragraphs that only hold images
 * become figures; a gallery becomes a two-column `.pgal`. A body image equal to the cover is
 * dropped: the page shows the cover itself.
 * `eagerFirst`: nothing is shown above the text, so the first body image loads eagerly.
 */
export function renderPost(post: Post, eagerFirst = false): string {
  let figures = 0;
  let inGallery = false;
  const toFigures = (part: string) =>
    part.replace(IMG_ONLY_PARAGRAPH, (_m, imgs: string) =>
      imgs.replace(IMG, (_i, attrs: string) => {
        const src = plainSrc(attr(attrs, "src"));
        if (post.cover && src === post.cover) return "";
        figures += 1;
        return figureHtml(src, attr(attrs, "alt"), { isEager: eagerFirst && figures === 1, inGallery });
      }),
    );
  return markdown
    .parse(markGalleries(post.body.replace(/<(\/?)pgal-/gi, "&lt;$1pgal-")), { async: false })
    .split(/(<pgal-(?:open|close)>)/)
    .map((part) => {
      if (!isGalleryMarker(part)) return toFigures(part);
      inGallery = part === "<pgal-open>";
      return GALLERY_TAGS[part];
    })
    .join("")
    .trim();
}

/** First paragraph as plain text — used when Wix had no excerpt/meta description. */
export function summary(post: Post, max = 160): string {
  const source = post.metaDescription || post.excerpt || post.body;
  const text = stripMarkdocTags(source)
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/[#*_>\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…` : text;
}
