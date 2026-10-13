---
name: shiseikan-brand
description: Use when designing, styling or animating anything on the Shiseikan dojo site (layout, colours, type, components, motion, hero, schedule blocks). Holds the owner's fixed visual decisions, tokens, banned slop patterns and motion rules.
---

# Shiseikan brand

Full rules: `dojo/brand.md`. Tokens: `src/app/globals.css`. Do not undo the owner's decisions.

## Non-negotiables
- Light design only. The real dojo photo is the hero background. No dark gradients over photos.
- "Modern but traditional". No ticket cards, ensō rings, stat strips, ghost kanji, glow buttons, pills everywhere, em dashes, or an eyebrow on every section.
- Palette: ink `#281a39`, indigo `#005e9d`, CTA `#0077b8`, sky `#6ab7dc`, mist `#bde9fb`, washi `#f4f7f9`. Fonts: Unbounded (display) and Onest (body). Radius 2 to 4px.
- Schedule: one colour per class kind (kids teal, morning sky, adults indigo, family violet), light tints with dark text.
- Logo: the original wordmark image `public/media/brand/wordmark.png` and its light variant. Never re-typeset.
- Icons: Phosphor only, no hand-rolled SVG.

## Motion
- Big and slow only in the first home section's entrance (CSS keyframes in `src/app/motion.css`, runs once, about 1.8s, final state for reduced-motion and no-JS).
- Everywhere else light: reveal, press feedback, hover on pointer devices only. Transform, opacity, clip-path only.
- Use the `animate`, `review-animations`, `improve-animations` skills for any change. No scroll listeners.

## Checks
`node .claude/skills/avoid-ai-design/scripts/detect.mjs src` shows 0 P0 and 0 P1; `npm run qa` for overflow and reduced-motion.
