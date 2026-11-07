import "server-only";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";
import { publicImageSize } from "./image-size";
import { isDocumentImage } from "./post-images";

export interface Post {
  id: string;
  title: string;
  slug: string;
  lang: string;
  published: string;
  updated: string;
  excerpt: string;
  metaDescription: string;
  cover: string;
  /** Optional description of a photographic cover (posters get a generic one). */
  coverAlt?: string;
  /** Optional cover video (Wix "embed" media). */
  video: string;
  categories: string[];
  minutesToRead: number;
  body: string;
}

const POSTS_DIR = join(process.cwd(), "src/content/posts");

function parse(file: string): Post {
  const raw = readFileSync(join(POSTS_DIR, file), "utf8").replace(/\r\n/g, "\n");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`Invalid post front-matter: ${file}`);
  const fields: Record<string, unknown> = {};
  for (const line of match[1].split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    fields[key] = value.startsWith('"') || value.startsWith("[") ? JSON.parse(value) : Number(value);
  }
  return { ...(fields as Omit<Post, "body">), body: match[2] };
}

let cache: Post[] | null = null;

/** All posts, newest first (matches the Wix "FEED" order). */
export function getPosts(): Post[] {
  if (!cache) {
    cache = readdirSync(POSTS_DIR)
      .filter((f) => f.endsWith(".md"))
      .map(parse)
      .toSorted((a, b) => b.published.localeCompare(a.published));
  }
  return cache;
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

const IMG_ONLY_PARAGRAPH = /<p>((?:\s*<img\s+[^>]*?\/?>)+)\s*<\/p>/g;
const IMG = /<img\s+([^>]*?)\/?>/g;
const GALLERY_OPEN = /<div class="post-gallery">/g;
const FIGURE = /<figure class="pf[^"]*"><img src="([^"]*)"[^>]*><\/figure>/g;
const attr = (attrs: string, name: string) => attrs.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? "";

/**
 * One image as a reading-view figure (design v25, `.prose .pf` in v25/news.css), with its size
 * reserved. A poster or flyer is a document (`.pf.doc`: natural proportions on a soft mat); every
 * other image is a photograph. The alt text describes the picture; there is no visible caption.
 */
export function figureHtml(src: string, alt: string, isEager = false): string {
  const size = publicImageSize(src);
  const dims = size ? ` width="${size.width}" height="${size.height}"` : "";
  const loading = isEager ? "" : ` loading="lazy"`;
  return `<figure class="pf${isDocumentImage(src) ? " doc" : ""}"><img src="${src}" alt="${alt}"${dims}${loading} decoding="async"></figure>`;
}

/**
 * Post body → HTML. Content is first-party (migrated from the dojo's own Wix blog).
 * Paragraphs that only hold images become figures; a Wix gallery becomes a two-column `.pgal`.
 * A body image equal to the cover is dropped: the page shows the cover itself.
 */
export function renderPost(post: Post): string {
  const html = marked
    .parse(post.body, { async: false, gfm: true })
    .replace(IMG_ONLY_PARAGRAPH, (_m, imgs: string) => imgs.replace(IMG, (_i, attrs: string) => figureHtml(attr(attrs, "src"), attr(attrs, "alt"))))
    .replace(GALLERY_OPEN, '<div class="pgal">');
  return post.cover ? html.replace(FIGURE, (figure, src: string) => (src === post.cover ? "" : figure)).trim() : html;
}

/** First paragraph as plain text — used when Wix had no excerpt/meta description. */
export function summary(post: Post, max = 160): string {
  const source = post.metaDescription || post.excerpt || post.body;
  const text = source
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/[#*_>\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…` : text;
}

export function formatDate(iso: string, locale: "bg" | "en"): string {
  return new Intl.DateTimeFormat(locale === "bg" ? "bg-BG" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Sofia",
  }).format(new Date(iso));
}
