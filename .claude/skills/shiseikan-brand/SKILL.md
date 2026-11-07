---
name: shiseikan-brand
description: Use when designing, styling or animating anything on the Shiseikan dojo site (layout, colours, type, components, motion, hero, schedule blocks). Holds the owner's fixed visual decisions, tokens, banned slop patterns and motion rules.
---

# Shiseikan brand

Full rules: `dojo/brand.md`. Tokens: `src/app/v25/tokens.css` (all styles are plain CSS in `src/app/v25/*.css`, imported in order by `src/app/globals.css`). Decision and reasoning: `docs/concepts-v2/DECISIONS.md` (version 25); the concept it was ported from: `docs/concepts-v2/concepts/25/`. Do not undo the owner's decisions.

## Non-negotiables
- Design v25 "Плоскости в движение", chosen by the owner 2026-11-07. It replaced v3 "Поклон" (history only).
- Light only, white ground. Ink `#0e1c2b`, ONE action colour `#00589a` (`--blue`, hover `#004a84`) for the button, every link and the blue planes, logo wave blue `#0088c0` (`--wave`, the focus ring) and sky `#68b0d8` (`--sky`, small marks and icons on blue) never as text, paper `#f5f8fa`, tints `--tint` `#f0f5f9` and `--tint2` `#e3edf4`. No gradients at all (not even scrims over photos), no drop shadows (an inset bar in the kind colour is a border, not a shadow).
- Type: Fira Sans 400/600 for text and interface (`--ft`), Montserrat 700 for headings only (`--fd`), both via `next/font` in `src/app/fonts.ts`. No italics, no third face.
- The blue planes: the landing first screen and the head of every inner page (`PageHead`) carry a real dojo photograph, black and white and darkened evenly (pre-rendered in `public/media/v25/photos`, `head-*.webp`, `hero-throw-dark.webp`) so white text passes AA. Where a blue plane ends, its edge is the logo's wave (`Edge`, the `--wa`/`--wb` paths).
- The landing first screen (`src/components/home/HomeHero.tsx`): Sensei's throw under the 合氣道 scroll, the word АЙКИДО, the teacher's name, the offer, the one CTA unit (`Go`), three facts (the next class filled in by the browser, `NextClassFact`) and the wave. Copy in `src/content/landing.ts`.
- Class kinds: Деца (teal `#0f7a70`), Възрастни (`#005e9d`), Възрастни сутрин (sky `#4fa9d8`), Смесена (violet `#5b4a9b`). Never "family" or "семейно". A small square (`Mark`) or a 5px inset bar beside a written label; light tints of the kind colour on the week cards and the chosen class. Words in `src/content/week.ts`.
- One CTA label: **Запиши се безплатно** / **Book your free class**, always through `Go` (button, offer, phone). Secondary actions are text links.
- Shape: photographs rounded (`--rp` 24px, 20px on phones), cards, fields and buttons `--rc`/`--rb` 14px. One 12-column grid (1240px) and one spacing scale (8 16 24 32 48 64 96).
- Logo: the original artwork only (`public/media/v25/brand/logo-full-240.webp`, `public/media/brand/logo.png`), never re-typeset or redrawn. Icons: the concept's own inline SVG line icons in `src/components/v25/Icon.tsx`, decorative, always beside text.

## Motion
- Heavy only in the landing first screen's entrance, once, settled by about 1.2s (the photograph settles, АЙКИДО climbs out of its mask letter by letter, the wave rolls in, the lines follow). Page heads get the same entrance lighter, settled by about .85s.
- Everywhere else light: one-shot reveals (16px, `Reveals.tsx` sets `.in`), press `scale(.97)`, hover on pointer devices only, the faint flowing water on the Sensei head (`FlowingWater`, only while visible). Transform, opacity, clip-path only. No scroll listeners. All in `src/app/v25/motion.css`.
- `prefers-reduced-motion` and no-JS show the final state; a CSS failsafe reveals anything still hidden after 2.5s.
- Use `animate`, `review-animations`, `improve-animations`; check frames with `node scripts/frames.mjs <dir>` and the `motion-reviewer` agent.

## Banned
Ensō rings, ghost kanji, glow, ticket cards, stat strips, pills everywhere, em dashes in copy, an eyebrow on every section, gradients or washes over photos, drop shadows, faux italics. Full list in `dojo/brand.md`.

## Checks
`npm run qa` (all gates), `node scripts/flows.mjs` (booking flows), `node .claude/skills/avoid-ai-design/scripts/detect.mjs src` (0 P0, 0 P1).
