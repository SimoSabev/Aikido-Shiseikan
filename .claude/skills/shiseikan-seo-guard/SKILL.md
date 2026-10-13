---
name: shiseikan-seo-guard
description: Use before AND after touching routes, slugs, metadata, redirects, sitemap, robots, canonical, hreflang, openGraph, JSON-LD or src/content/pages.ts on the Shiseikan site. Protects the immutable Wix-derived SEO fields and runs verify-urls (must be 97/97).
---

# Shiseikan SEO guard

Details: `dojo/seo.md`. Code: `src/content/pages.ts`, `src/content/redirects.ts`, `src/lib/seo.ts`, `src/lib/routes.ts`, `src/components/JsonLd.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`.

## Immutable (never change)
- Every URL and route slug (Cyrillic slugs, BG at root, EN under `/en`, posts BG-only).
- Page titles and meta descriptions in `src/content/pages.ts`, verbatim, even when they read badly (the detector's "world-class" P2 is the allowed exception).
- Canonical form `https://www.aikidoshiseikan.com/<percent-encoded path>`, no trailing slash. hreflang bg-BG / en-US / x-default where both exist. The 308 redirects.
- JSON-LD facts that came from Wix (name, address, phone, geo, sameAs).

## Allowed
- H1 and visible copy (dojo name must stay in the visible text).
- `metadata.openGraph` may only GAIN images; never edit its text fields.
- Add JSON-LD only for real facts (FAQPage only with real answers, Event only for real dated events).

## Steps
1. Before editing: note the current values (`git diff` later proves they are unchanged).
2. After editing: `git diff -- src/content/pages.ts src/content/redirects.ts` shows no changed meta strings.
3. Run `node scripts/verify-urls.mjs <base>` and expect `97/97 OK`.
4. Check hreflang and canonical on one BG and one EN page (fetch the HTML and read the head).
