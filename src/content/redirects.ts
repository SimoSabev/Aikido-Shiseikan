export interface LegacyRedirect {
  from: string;
  to: string;
  reason: string;
}

const wixSlugRenames: readonly LegacyRedirect[] = [
  { from: "/lead-collection", to: "/free-training", reason: "Wix page slug rename (2026-09-19)" },
  { from: "/members", to: "/членове", reason: "Wix page slug rename (2025-05-17)" },
  { from: "/blog", to: "/новини", reason: "Wix page slug rename (2025-05-17)" },
  { from: "/programs-1", to: "/програма", reason: "Wix page slug rename (2025-05-17)" },
  { from: "/contact-3", to: "/курс", reason: "Wix page slug rename (2025-05-17)" },
];

/**
 * 301s so no indexed URL, internal link or backlink from the Wix era is lost.
 * Sources: Wix SEO Redirects API + crawl of every internal link
 * (docs/wix-audit/api/site.json, docs/wix-audit/url-inventory.md).
 */
export const legacyRedirects: readonly LegacyRedirect[] = [
  ...wixSlugRenames,
  // Same renames for the /en mirror (Wix Multilingual served both).
  ...wixSlugRenames.map((r) => ({ from: `/en${r.from}`, to: `/en${r.to}`, reason: `${r.reason} — EN mirror` })),

  // Linked from Wix templates but returned 404 — send visitors somewhere useful.
  { from: "/about", to: "/", reason: "Wix 404 (template link)" },
  { from: "/en/about", to: "/en", reason: "Wix 404 (template link)" },
  { from: "/contact", to: "/курс", reason: "Wix 404; contact details + form live on /курс" },
  { from: "/en/contact", to: "/en/курс", reason: "Wix 404; contact details + form live on /en/курс" },

  // Posts and the category page existed only in BG (EN returned 404 on Wix).
  { from: "/en/post/:slug", to: "/post/:slug", reason: "EN post URLs were 404 on Wix" },
  { from: "/en/новини/categories/:category", to: "/новини/categories/:category", reason: "EN category was 404 on Wix" },

  // Duplicates / app shells discovered by the crawl.
  { from: "/home", to: "/", reason: "Wix duplicate of the home page" },
  { from: "/en/home", to: "/en", reason: "Wix duplicate of the home page" },
  { from: "/events", to: "/event-list", reason: "Wix Events app page" },
  { from: "/en/events", to: "/en/event-list", reason: "Wix Events app page" },
  { from: "/bg", to: "/", reason: "Wix language alias" },
  { from: "/bg/:path*", to: "/:path*", reason: "Wix language alias" },

  // Wix system / app pages with no content of their own.
  { from: "/event-details/:slug*", to: "/event-list", reason: "Wix Events detail pages (no events)" },
  { from: "/en/event-details/:slug*", to: "/en/event-list", reason: "Wix Events detail pages (no events)" },
  { from: "/profile/:path*", to: "/", reason: "Wix Members profile pages" },
  { from: "/en/profile/:path*", to: "/en", reason: "Wix Members profile pages" },
  { from: "/thank-you-page", to: "/", reason: "Wix form thank-you page (now inline confirmation)" },
  { from: "/en/thank-you-page", to: "/en", reason: "Wix form thank-you page (now inline confirmation)" },
  { from: "/search-results", to: "/новини", reason: "Wix site search results page" },
  { from: "/en/search-results", to: "/en/новини", reason: "Wix site search results page" },

  // Wix's sitemap files (its robots.txt named two; search consoles may still hold them) and its blog feed.
  ...["/pages-sitemap.xml", "/blog-posts-sitemap.xml", "/blog-categories-sitemap.xml", "/en_en-sitemap.xml", "/en_en-pages-sitemap.xml"].map(
    (from) => ({ from, to: "/sitemap.xml", reason: "Wix sitemap file; one sitemap now" }),
  ),
  { from: "/blog-feed.xml", to: "/новини", reason: "Wix blog RSS feed (none on the new site)" },
];
