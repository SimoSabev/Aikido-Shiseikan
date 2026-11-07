import type { Locale } from "@/lib/site";

/**
 * Social share images (1200x630) for the key pages, keyed by locale-free path. Built by
 * scripts/make-og.py in the design v25 look: a darkened black-and-white dojo photograph, the page
 * name and one line in white, the original logo in the crest of a paper wave. Each page has a
 * Bulgarian and an English image, since the text is in the page's language. Every other page,
 * and every post without a landscape cover, keeps the default /media/brand/og.jpg (src/lib/seo.ts).
 * Kept apart from pages.ts, whose meta strings are immutable.
 */
export const ogImages: Readonly<Record<string, string>> = {
  "/": "/media/og/home.jpg",
  "/програма": "/media/og/schedule.jpg",
  "/курс": "/media/og/course.jpg",
  "/free-training": "/media/og/free.jpg",
  "/новини": "/media/og/news.jpg",
  "/сенсей": "/media/og/sensei.jpg",
  "/контакти": "/media/og/contacts.jpg",
};

export const ogImagesEn: Readonly<Record<string, string>> = {
  "/": "/media/og/home-en.jpg",
  "/програма": "/media/og/schedule-en.jpg",
  "/курс": "/media/og/course-en.jpg",
  "/free-training": "/media/og/free-en.jpg",
  "/новини": "/media/og/news-en.jpg",
  "/сенсей": "/media/og/sensei-en.jpg",
  "/контакти": "/media/og/contacts-en.jpg",
};

/** The share image for a page in a locale, or undefined for the default og.jpg. */
export function ogImageFor(locale: Locale, path: string): string | undefined {
  return (locale === "bg" ? ogImages : ogImagesEn)[path];
}
