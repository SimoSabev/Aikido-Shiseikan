import "server-only";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";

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

/** Post body → HTML. Content is first-party (migrated from the dojo's own Wix blog). */
export function renderPost(post: Post): string {
  return marked.parse(post.body, { async: false, gfm: true });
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
