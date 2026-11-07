---
name: shiseikan-photos
description: Use when choosing, cropping or adding photos on the Shiseikan site (hero, page heads, sections, gallery, OG image) or when reviewing images. Picks only real photos from dojo/photos.md, never AI-generated Wix images, and sets correct next/image sizes and priority.
---

# Shiseikan photos

Catalogue: `dojo/photos.md` (subject, who, crop focus, verdict, do-not-use list). Originals: `public/media/photos/` (registry `src/content/photos.ts`, `manifest.json`). What the site serves: `public/media/v25/photos/*.webp`, prepared from those originals (concept copies in `docs/concepts-v2/assets/photos`).

## Steps
1. Choose from `dojo/photos.md` only; respect its verdicts: **DO-NOT-USE** never (AI-generated, blurry, duplicates, a child pinned face-down, close-ups needing parental consent), **USE-GALLERY-ONLY** only in news or a gallery, never as a lead photo.
2. Never use AI-generated images from the Wix library as dojo photos. The archive `media-archive/wix-library` may be used only after checking the image is a real photograph.
3. To see options: `python scripts/contact-sheet.py public/media/photos <scratchpad dir>` and look at the sheets.
4. Two treatments, both from a real catalogued photo:
   - on a blue plane (the landing hero, every `PageHead`): black and white and darkened evenly, so white text passes AA on every pixel. Pre-render it as `public/media/v25/photos/head-<page>.webp` (`hero-throw-dark.webp` for the landing) and register it in `src/content/heads.ts` (`pageHeads`, with `pos` for wide screens and `posm` for phones). No gradient or scrim, ever; darken the whole photo instead.
   - in a section (groups, hall, course, Sensei): the photo as it is, as webp in `public/media/v25/photos`, set in a rounded frame (`--rp`). The data sits with the section's copy (`src/content/landing.ts`, `contacts.ts`, `course-page.ts`, `sensei.ts`) with its `position` as the crop focus from the catalogue.
   Posters and flyers are documents and stay unfiltered inside their post (`src/lib/post-images.ts`).
5. Render with `next/image`:
   - the LCP image gets `preload` and `fetchPriority="high"` (the landing hero, a page head's photo), nothing else does;
   - `sizes` must match the rendered width (`100vw` for a full-bleed head, `(max-width: 760px) 100vw, 66vw` or `33vw` for section frames);
   - the crop focus goes in `object-position` (the `position` or `pos`/`posm` fields), not in a re-crop of the file.
6. Alt text in Bulgarian (English on EN pages): descriptive, not stuffed with keywords. Decorative images, like the page-head photos behind the H1, get `alt=""`.
7. Share images: `python scripts/make-og.py` builds them from the head photos (see `src/content/og.ts`).
8. New photo: add the original to `public/media/photos/`, `manifest.json`, `src/content/photos.ts` and a row in `dojo/photos.md`, then the webp in `public/media/v25/photos/`.
