# Brand and visual rules

Owner decisions of 2026-10-13. Do not undo them. Code source of truth for tokens: `src/app/globals.css` (`:root` and `@theme inline`).

## Direction
Light, serious and traditional, but modern. Not a template, not AI slop. The real dojo photograph is the hero background. No dark gradients over photos.

## Palette tokens
| Token | Value | Use |
|---|---|---|
| ink / `--sumi` | `#281a39` | text, the dark "path to harmony" band |
| indigo / `--ai` | `#005e9d` | links, adults, the sign-up band |
| CTA / `--cta` | `#0077b8` | the one action colour (white text 4.9:1) |
| sky / `--sora` | `#6ab7dc` | morning classes, text only on dark grounds |
| mist / `--mist` | `#bde9fb` | soft fills |
| washi / `--washi` | `#f4f7f9` | page ground |

Schedule colours, one per class kind, one cool gamut. Blocks are light tints with dark text:
kids teal `#0f7a70`, morning sky `#4fa9d8`, adults indigo `#005e9d`, family violet `#5b4a9b` (tints `--c-*-tint`).

## Type
Unbounded for display, Onest for body (both have good Cyrillic). Max two families, `next/font`, `swap`. Body at least 17px, 45 to 75 characters per line.

## Shape
Radius 2 to 4px (`--radius-s/m/l`). One shadow language, one icon family (Phosphor, never hand-rolled SVG), one accent for actions.

## Logo
The original Wix wordmark `public/media/brand/wordmark.png`, with a light variant for dark grounds. Never re-typeset it.

## Motion
- Big and slow motion only in the entrance of the first home section (CSS keyframes in `src/app/motion.css`, eases `--ease-sweep/--ease-settle/--ease-rise`, finished feeling at about 1.8s, runs once).
- Everywhere else light: subtle reveals, press feedback, hover (hover only on pointer devices).
- Animate transform, opacity and clip-path only, never layout properties.
- `prefers-reduced-motion` and no-JS must show the final state with all content visible.
- No parallax, no `window.addEventListener('scroll')`.

## Banned patterns (the AI-slop list)
Ticket cards, ensō rings as decoration, stat strips, ghost kanji, glow buttons, pills everywhere, em dashes in copy, an eyebrow label on every section, uniform card grids, centred gradient-blob heroes, dark gradient over photos.
Detector: `node .claude/skills/avoid-ai-design/scripts/detect.mjs src` must show 0 P0 and 0 P1 (the Wix meta string "world-class" is the one allowed exception).

## Accessibility floor
Contrast AA everywhere including text over photos, tap targets at least 44px, visible focus, one H1 per page, 16px inputs (no iOS zoom).
