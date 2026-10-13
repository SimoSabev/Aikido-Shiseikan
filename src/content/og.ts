/**
 * Social share images for the key pages, keyed by path (built by
 * scripts/make-og.py: a real dojo photo above a washi strip with the wordmark).
 * The strip carries a Bulgarian tagline, so only the BG pages use them; every
 * other page keeps the default /media/brand/og.jpg. Kept apart from pages.ts,
 * whose meta strings are immutable.
 */
export const ogImages: Readonly<Record<string, string>> = {
  "/": "/media/og/home.jpg",
  "/програма": "/media/og/schedule.jpg",
  "/курс": "/media/og/course.jpg",
  "/free-training": "/media/og/free.jpg",
  "/новини": "/media/og/news.jpg",
};
