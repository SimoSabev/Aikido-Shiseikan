import "server-only";
import { readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { parse as parseYaml } from "yaml";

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
  /** The admin's "the cover is a poster": shown whole inside the post, never as a photograph. */
  coverIsPoster?: boolean;
  /** Optional cover video (Wix "embed" media). */
  video: string;
  categories: string[];
  minutesToRead: number;
  body: string;
}

export const POSTS_DIR = join(process.cwd(), "src/content/posts");

/**
 * The nine posts migrated from Wix. Their addresses are indexed, so the build fails if one is
 * renamed, deleted or turned into a draft in the admin (docs/ADMIN.md: never change them).
 */
export const WIX_POST_SLUGS = [
  "30-години-шисейкан-айкидо-доджо",
  "годишен-летен-семинар-по-айкидо-варна-българия",
  "запишете-детето-си-в-група-за-начинаещи-по-айкидо",
  "искате-да-се-научите-да-се-защитавате-имате-нужда-от-хоби-което-да-ви-поддържа-в-здрава-форма-или",
  "курс-за-начинаещи",
  "нов-курс-за-начинаещи-малки-и-големи",
  "нова-група-за-начинаещи",
  "ролята-на-партньорствата-в-айкидо",
  "семинар-в-гърция-7-10-11-2024-г",
] as const;

const FRONT_MATTER = /^---\n([\s\S]*?)\n---(?:\n|$)([\s\S]*)$/;
const WORDS_PER_MINUTE = 200;

const text = (v: unknown): string => (typeof v === "string" ? v.trim() : "");
const isDate = (v: string) => v !== "" && !Number.isNaN(Date.parse(v));

/** Reading time when the front matter has none (new posts): words / 200, at least one minute. */
function minutesFor(body: string): number {
  const words = body.replace(/\{%[^%]*%\}|!\[[^\]]*\]\([^)]*\)|<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

export interface ParsedFile {
  post: Post;
  draft: boolean;
}

/**
 * One post file. The front matter is YAML (the admin writes plain YAML; the migrated Wix posts
 * use JSON-style quoted values, which YAML reads the same). The address is the file name.
 * Wix posts carry `published`/`updated`/`cover`; admin posts carry `date`/`coverImage`.
 * A missing or broken required field throws, so a bad save fails the build instead of the page.
 */
export function parsePostFile(file: string): ParsedFile {
  const raw = readFileSync(join(POSTS_DIR, file), "utf8").replace(/\r\n/g, "\n");
  const match = raw.match(FRONT_MATTER);
  if (!match) throw new Error(`Post ${file}: no front matter between --- lines`);
  const fm: Record<string, unknown> = parseYaml(match[1]) ?? {};
  const body = match[2];
  const slug = basename(file, ".md").normalize("NFC");

  const title = text(fm.title);
  const published = text(fm.published) || text(fm.date);
  const updated = text(fm.updated) || published;
  const categories = fm.categories ?? [];
  const cover = text(fm.coverImage) || text(fm.cover);
  const problems = [
    !title && "title is empty",
    !isDate(published) && `date "${published}" is not a date`,
    !isDate(updated) && `updated "${updated}" is not a date`,
    !(Array.isArray(categories) && categories.every((c) => typeof c === "string")) && "categories must be a list",
    cover && !cover.startsWith("/") && `cover "${cover}" must start with /`,
  ].filter(Boolean);
  if (problems.length) throw new Error(`Post ${file}: ${problems.join("; ")}`);

  const minutes = Number(fm.minutesToRead);
  const post: Post = {
    id: text(fm.id) || slug,
    title,
    slug,
    lang: text(fm.lang) || "bg",
    published,
    updated,
    excerpt: text(fm.excerpt),
    metaDescription: text(fm.metaDescription),
    cover,
    ...(text(fm.coverAlt) ? { coverAlt: text(fm.coverAlt) } : {}),
    ...(fm.coverIsPoster === true ? { coverIsPoster: true } : {}),
    video: text(fm.video),
    categories: categories as string[],
    minutesToRead: Number.isFinite(minutes) && minutes > 0 ? minutes : minutesFor(body),
    body,
  };
  return { post, draft: fm.draft === true };
}
