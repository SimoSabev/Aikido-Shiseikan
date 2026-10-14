---
name: shiseikan-brand
description: Use when designing, styling or animating anything on the Shiseikan dojo site (layout, colours, type, components, motion, hero, schedule blocks). Holds the owner's fixed visual decisions, tokens, banned slop patterns and motion rules.
---

# Shiseikan brand

Full rules: `dojo/brand.md`. Tokens: `src/app/globals.css`. Do not undo the owner's decisions.

## Non-negotiables
- Design v2 "paper, ink, seal", the owner's decision of 2026-10-15 (spec `docs/overnight/DESIGN-V2.md`). It replaced the earlier blue palette and display fonts.
- Light only. Warm paper ground, sumi ink, ONE indigo for every action and link, one vermilion hanko mark. The real dojo photo (black and white) is the hero; nothing over photos.
- "Modern but traditional". No ticket cards, ensō rings, stat strips, ghost kanji, glow buttons, pills, em dashes, eyebrow labels, gradients, shadows, ring-1 outlines, rounded or tinted blocks, repeated two-column splits.
- Palette: paper `#f3eee3`, paper-deep `#e9e1d1`, card `#faf7f0`, sumi `#1e1b22`, indigo `#1f3b5a` (hover `#16293f`), hanko `#a8392b` (only the next-class mark, the active-nav underline, the "next class" words). Fonts: Source Serif 4 (`font-serif`: headings, text, times) and Source Sans 3 (`font-ui`: navigation, buttons, labels, dates). Radius 0; buttons and fields 2px.
- Schedule: one colour per class kind (kids teal, morning sky, adults indigo, family violet) as a 10px key square beside the label only. Text is always sumi.
- Photos: monochrome (`[data-photo]` filter), square, on a mounted `Plate` with a factual caption. Posters and flyers are documents: unfiltered, only inside their post, on a paper-deep mat.
- Structure: a double rule (`ChapterHead`, `ChapterSplit`, `PageHero`) opens every chapter and page. Inner pages are type-led (`PageHero`), vary their composition, and end with one text link (`FreeClassLink`). Secondary actions are `TextLink` / `linkClass`, never boxes. The filled button appears only in the header, hero, forms and mobile bar.
- Logo: the original wordmark image `public/media/brand/wordmark.png` and its light variant. Never re-typeset.
- Icons: Phosphor only, no hand-rolled SVG.

## Motion
- Big and slow only in the first home section's entrance (CSS keyframes in `src/app/motion.css`, runs once, about 1.8s, final state for reduced-motion and no-JS).
- Everywhere else light: reveal, press feedback, hover on pointer devices only. Transform, opacity, clip-path only.
- Use the `animate`, `review-animations`, `improve-animations` skills for any change. No scroll listeners.

## Checks
`node .claude/skills/avoid-ai-design/scripts/detect.mjs src` shows 0 P0 and 0 P1; `npm run qa` for overflow and reduced-motion.
