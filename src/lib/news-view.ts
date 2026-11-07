import "server-only";
import { newsCopy } from "@/content/news-pages";
import { stripMarkdocTags } from "./html";
import { isDocumentImage } from "./post-images";
import type { Post } from "./posts";
import { summary } from "./posts";
import type { Locale } from "./site";

export interface DateParts {
  day: string;
  /** "юли 2026", "July 2026" */
  monthYear: string;
  /** "14 юли 2026", "14 July 2026" (concept 25 writes no "г.") */
  full: string;
}

/** A post date in Sofia, split for the large day of the latest post. */
export function dateParts(iso: string, locale: Locale): DateParts {
  const parts = new Intl.DateTimeFormat(locale === "bg" ? "bg-BG" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Sofia",
  }).formatToParts(new Date(iso));
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "";
  const day = get("day");
  const monthYear = `${get("month")} ${get("year")}`;
  return { day, monthYear, full: `${day} ${monthYear}` };
}

/** The label beside the small square: Семинари for the seminar category, Новини otherwise. */
export function categoryLabel(post: Post, locale: Locale): string {
  const labels = newsCopy[locale].category;
  return post.categories.includes("seminari") ? labels.seminari : labels.news;
}

const FIRST_SENTENCE = /^(.+?[.!?…])(?=\s+[„"«A-ZА-ЯЁ0-9])/;

/** One Markdown block as plain text: no tags, images, link syntax or emphasis marks. */
function plain(block: string): string {
  return stripMarkdocTags(block)
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^\s*(#{1,6}|[-*•]|\d+[.)])\s+/gm, "")
    .replace(/[*_]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** The Wix excerpt, or else the first sentence of the first paragraph (as concept 25 does). */
export function excerptOf(post: Post): string {
  if (post.excerpt.trim()) return post.excerpt.trim();
  const first = post.body.replace(/\r\n?/g, "\n").split(/\n\s*\n/).map(plain).find(Boolean) ?? summary(post);
  return FIRST_SENTENCE.exec(first)?.[1] ?? first;
}

/**
 * A cover shown as a photograph in the list and on the reading page. Posters and flyers are
 * documents (they stay inside their post), as is a cover the admin marks as a poster; a video's
 * poster frame is not a photograph either.
 */
export function coverPhoto(post: Post): string | undefined {
  return post.cover && !post.video && !post.coverIsPoster && !isDocumentImage(post.cover) ? post.cover : undefined;
}
