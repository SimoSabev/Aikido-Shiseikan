---
name: shiseikan-brand
description: Use when designing, styling or animating anything on the Shiseikan dojo site (layout, colours, type, components, motion, hero, schedule blocks). Holds the owner's fixed visual decisions, tokens, banned slop patterns and motion rules.
---

# Shiseikan brand

Full rules: `dojo/brand.md`. Tokens: `src/app/globals.css`. Decision and reasoning: `docs/redesign-v3/DECISION.md`. Do not undo the owner's decisions.

## Non-negotiables
- Redesign v3 "Поклон", chosen 2026-10-15 on the owner's brief. It replaced design v2 "paper, ink, seal" (history only).
- Light only. Paper `#f5f8fa`, paper-2 `#e8f1f7`, ink `#0e1c2b`, ONE action colour `#00589a` (hover `#004a84`) for the button, every link and the solid sign-up band, logo wave blue `#0088c0` and sky `#68b0d8` only for marks (offer bar, today's column, focus ring), never text. No gradients at all (not even scrims over photos), no shadows.
- Type: Golos Text only (400/500/600, `--font-golos`). No italics, no second display face.
- The home first screen names the dojo and the teacher, carries the offer, the one button with the phone and the credentials (VI дан Айкикай, from 1990, AWA) in one ruled row, and shows our photograph of the throw under the 合氣道 scroll (`throw-bw-7` portrait on desktop, `hero-throw-bw-1` landscape on phones).
- Schedule kinds: деца (teal `#0f7a70`), възрастни (indigo `#005e9d`), възрастни сутрин (sky `#4fa9d8`), смесена (violet `#5b4a9b`). Never "family" or "семейно". Squares or 4px bars beside written labels; light tints only in the next-class rows and the chosen group.
- One CTA label: **Запиши се безплатно** / **Book your free class**. Secondary actions are `TextLink` / `linkClass`.
- Sections open with one 1px ink rule (`ChapterHead`, `ChapterSplit`, `PageHero`); no eyebrows on every section.
- Photos: real, black and white via `[data-photo]`, square, factual captions. Logo: the original wordmark images, never re-typeset. Icons: Phosphor only.

## Motion
- Big and slow only in the first home section's entrance (masked headline lines, the door opening of the photo), once, settled by about 1.2s.
- Everywhere else light: 350ms reveals, press `scale(.97)`, hover on pointer devices only. Transform, opacity, clip-path only. No scroll listeners.
- Use `animate`, `review-animations`, `improve-animations`; check frames with `node scripts/frames.mjs <dir>` and the `motion-reviewer` agent.

## Checks
`npm run qa` (all gates), `node scripts/flows.mjs` (booking flows), `node .claude/skills/avoid-ai-design/scripts/detect.mjs src` (0 P0, 0 P1).
