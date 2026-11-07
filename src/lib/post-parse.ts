import "server-only";
import { readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { parse as parseYaml } from "yaml";
import { stripMarkdocTags } from "./html";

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
/** A date as text; a YAML reader that turns `2026-11-08` into a Date gives the same day back. */
const dateText = (v: unknown): string =>
  v instanceof Date && !Number.isNaN(v.getTime()) ? v.toISOString().slice(0, 10) : text(v);
const isDate = (v: string) => v !== "" && !Number.isNaN(Date.parse(v));

/** A post image: a raster file under /media (the admin saves to /media/posts/), no query, no way up. */
const IMAGE_PATH = /^\/media\/[^?#]*\.(jpe?g|png|webp|avif|gif)$/i;
/** Markdown and Markdoc images, `![alt](src)` or `![alt](<src> "title")`: the src. */
const BODY_IMAGE = /!\[[^\]]*\]\(\s*<?([^\s)>]+)/g;

function decoded(path: string): string {
  try {
    return decodeURI(path);
  } catch {
    return path;
  }
}

/** What is wrong with an image path, or "" for a good one. */
function imageProblem(what: string, path: string): string {
  if (path.includes("..") || decoded(path).includes("..")) return `${what} "${path}" съдържа "..", което не е позволено`;
  if (!IMAGE_PATH.test(path)) return `${what} "${path}" трябва да е снимка под /media/ (jpg, png, webp, avif или gif)`;
  return "";
}

/** The YAML between the --- lines; a broken one fails with the file's name. */
function readFrontMatter(file: string, yaml: string): Record<string, unknown> {
  let fm: unknown;
  try {
    fm = parseYaml(yaml);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`Новина src/content/posts/${file}: заглавната част (между редовете ---) не се чете: ${reason}`);
  }
  return fm && typeof fm === "object" && !Array.isArray(fm) ? (fm as Record<string, unknown>) : {};
}

/** Reading time when the front matter has none (new posts): words / 200, at least one minute. */
function minutesFor(body: string): number {
  const words = stripMarkdocTags(body).replace(/!\[[^\]]*\]\([^)]*\)|<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

export interface ParsedFile {
  post: Post;
  draft: boolean;
}

/**
 * One post file. The front matter is YAML (the admin writes plain YAML; the migrated Wix posts
 * use JSON-style quoted values, which YAML reads the same). The address is the file name.
 * Wix posts carry `published`/`updated`/`cover` (their `date` only mirrors `published` for the
 * admin, and `published` wins); admin posts carry `date`/`coverImage`. A draft is not checked: it
 * is never shown, so an unfinished one cannot stop the site from building. On any other post a
 * missing or broken field throws, in Bulgarian and naming the file, so a bad save fails the build
 * instead of the page.
 */
export function parsePostFile(file: string): ParsedFile {
  const raw = readFileSync(join(POSTS_DIR, file), "utf8").replace(/\r\n/g, "\n");
  const match = raw.match(FRONT_MATTER);
  if (!match) throw new Error(`Новина src/content/posts/${file}: липсва заглавната част между редовете ---`);
  const fm = readFrontMatter(file, match[1]);
  const body = match[2];
  const slug = basename(file, ".md").normalize("NFC");
  const draft = fm.draft === true;

  const title = text(fm.title);
  const published = text(fm.published) || dateText(fm.date);
  const updated = text(fm.updated) || published;
  const categories = fm.categories ?? [];
  const cover = text(fm.coverImage) || text(fm.cover);
  if (!draft) {
    const problems = [
      !title && "заглавието е празно",
      !isDate(published) && (published ? `датата "${published}" не е дата` : "датата е празна"),
      updated !== published && !isDate(updated) && `датата на промяна "${updated}" не е дата`,
      !(Array.isArray(categories) && categories.every((c) => typeof c === "string")) && "категориите трябва да са списък",
      cover && imageProblem("основната снимка", cover),
      ...[...body.matchAll(BODY_IMAGE)].map((m) => imageProblem("снимката в текста", m[1])),
    ].filter(Boolean);
    if (problems.length) throw new Error(`Новина src/content/posts/${file} („${title || slug}“): ${problems.join("; ")}`);
  }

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
  return { post, draft };
}
