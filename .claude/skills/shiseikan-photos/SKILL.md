---
name: shiseikan-photos
description: Use when choosing, cropping or adding photos on the Shiseikan site (hero, sections, gallery, OG image) or when reviewing images. Picks only real photos from dojo/photos.md, never AI-generated Wix images, and sets correct next/image sizes and priority.
---

# Shiseikan photos

Catalogue: `dojo/photos.md` (subject, who, crop focus, verdict, do-not-use list). Registry: `src/content/photos.ts`. Files: `public/media/photos/`.

## Steps
1. Choose from `dojo/photos.md` only; respect its DO-NOT-USE list (AI-generated, blurry, a child pinned face-down, close-ups needing parental consent).
2. Never use AI-generated images from the Wix library as dojo photos. The archive `media-archive/wix-library` may be used only after checking the image is a real photograph.
3. To see options: `python scripts/contact-sheet.py public/media/photos <scratchpad dir>` and look at the sheets.
4. Use `Plate` (a mounted photograph with a factual caption) or `Photo` (`src/components/Media.tsx`; props `name`, `alt`, `sizes`, `priority`, `className` for the aspect ratio, `imgClassName`), or `next/image` inside a `[data-photo]` wrapper. Every photograph is monochrome through that wrapper (`dojo/photos.md`, "Treatment and plates"); posters and flyers are documents and stay unfiltered inside their post (`src/lib/post-images.ts`):
   - the LCP hero image gets `priority` (and `fetchPriority="high"`), nothing else does;
   - `sizes` must match the rendered width (e.g. `100vw` for a full-bleed hero, `(min-width: 1024px) 33vw, 100vw` for a card);
   - set the crop focus from the catalogue by passing an `object-[x%_y%]` class through `imgClassName` (the registry has no focus field).
5. Alt text in Bulgarian: descriptive, not stuffed with keywords. Decorative images get `alt=""`.
6. New photo: add it to `public/media/photos/`, `manifest.json`, `src/content/photos.ts`, and a row in `dojo/photos.md`.
