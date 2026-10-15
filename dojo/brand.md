# Brand and visual rules

Design v2, decided 2026-10-15 at the owner's request: "paper, ink, seal". It replaces the owner's earlier fixed palette, fonts and CTA colour (2026-10-13); everything else in `CLAUDE.md` stays. Reasoning, critics and the full spec: `docs/overnight/DESIGN-V2.md`. Code source of truth for tokens: `src/app/globals.css` (`:root` and `@theme inline`).

## Direction
A printed publication: warm paper, sumi ink, one indigo for every action, one vermilion seal mark. Light, serious, traditional and modern, built to age well. Not a template, not AI slop. The real dojo photograph (black and white) is the hero; no gradients, no shadows, no ring outlines, no rounded blocks.

## Colour tokens
| Token | Value | Use |
|---|---|---|
| paper / `--washi` | `#f3eee3` | the ground (ink on it 14.7:1) |
| paper-deep / `--washi-2` | `#e9e1d1` | bands, the sign-up, the footer (ink 13.1:1) |
| card / `--card` | `#faf7f0` | plate mats, logo plates, text on indigo |
| sumi / `--sumi` | `#1e1b22` | text, rules |
| `--ink-soft` | `#4a4540` | secondary text (8.2:1 on paper, 7.3:1 on paper-deep) |
| `--ink-faint` | `#6b645b` | rest-day lines only, on paper only (5.0:1) |
| indigo cloth / `--ai`, `--cta` | `#1f3b5a` (hover `#16293f`) | every action and link (9.9:1 on paper) |
| hanko / `--hanko` | `#a8392b` | ONLY the 3px mark beside the next class, the 2px active-nav underline, the "next class" words and the active news filter (5.5:1) |
| `--rule` / `--rule-soft` | ink at 22% / 14% | hairlines / plate borders |

Class kinds keep their hexes (kids teal `#0f7a70`, morning sky `#4fa9d8`, adults indigo `#005e9d`, family violet `#5b4a9b`) but appear ONLY as a 10px square beside the class name, never as a tinted block. The label always sits next to the square; sky is under 3:1 and never carries meaning alone. `#005e9d` and sky survive only as these keys and inside the wordmark; they are not UI colours. The old `--sora`, `--mist` and the `#0077b8` CTA are gone.

## Type
Source Serif 4 (headings, lead, body prose, captions, schedule times; Tailwind `font-serif`) and Source Sans 3 (navigation, buttons, labels, form fields, dates, day names; `font-ui`), both via `next/font` with the Cyrillic subset (`src/app/fonts.ts`). Italic is a separate, lazily loaded face for the harmony statement, plate captions and quotes. `locl` is off for roman Cyrillic (the Bulgarian cursive forms looked wrong upright) and left on for italic.
- H1 `clamp(2.5rem, 1.6rem + 3.4vw, 4.25rem)`, weight 400; H2 `clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem)`, 400; H3 1.375rem, 600; lead 1.3125rem; body 18px / 1.65, measure about 62ch; captions and dates at least 15px.
- No heading above weight 600, no uppercase tracking labels, no eyebrows. Weekday names in small caps; times in serif 500 with lining tabular figures.

## Spacing, shape, ornament
- 4px base. Tokens `--s-4..--s-9` (the 4, 8, 12px steps are Tailwind's `1`, `2`, `3`), section tokens `--tight`, `--major`, `--pause`, gutter 32px (20px on phones), container 1200px. Neighbouring sections never share one composition or padding.
- Radius 0 on photos, blocks and cards; 2px on buttons and inputs. No shadows, no gradients.
- Chapter opening: the double rule (3px, 4px gap, 1px, sumi) above an H2 (`ChapterHead`, `ChapterSplit`). Inner pages open the same way: `PageHero` = double rule, H1, lead, 96px above (below the header) and 72px below, optional mounted plate. This rule and the hanko mark are the only ornaments.
- Buttons: indigo fill, card-colour text, 56px tall (header 44px), no shadow. Secondary actions are underlined indigo text links with a light Phosphor ArrowRight (`TextLink`, `linkClass` in `ui.ts`), never outlined boxes. The CTA (one label, `t(locale).cta.freeClass`) appears only in the header, the hero, the forms, the mobile bar and as the final text link of an inner page (`FreeClassLink`).
- Forms: ruled fields (56px, bottom border), labels above, visible indigo focus ring, the privacy sentence once, optional fields marked "(по желание)".

## Photography
See `dojo/photos.md`. Every real dojo photograph is black and white with a touch of warmth (`[data-photo] img { filter: grayscale(1) sepia(.12) contrast(1.06) brightness(.98) }`), square, never coloured on hover, on a mounted plate (`Plate`: card mat 10px, 1px hairline, factual italic caption taken from the alt text). The footer map iframe gets `grayscale(1) contrast(.95)`. News posters and flyers are documents: no filter, shown only inside their post at natural proportions on a paper-deep mat with a hairline (`src/lib/post-images.ts` lists them). The OG images (`scripts/make-og.py`) use the same treatment above a paper strip.

## Logo
The original Wix wordmark `public/media/brand/wordmark.png`, with a light variant for dark grounds. Never re-typeset it. It is pale blue (about 1.9:1 on paper, a logo, unchanged by owner decision).

## Motion
- Big and slow motion only in the entrance of the first home section (CSS keyframes in `src/app/motion.css`, eases `--ease-sweep/--ease-settle/--ease-rise`, finished feeling at about 1.8s, runs once).
- Everywhere else light: subtle reveals, press feedback, hover (hover only on pointer devices). Inner-page titles settle in with a short CSS animation (`page-in`).
- Animate transform, opacity and clip-path only, never layout properties.
- `prefers-reduced-motion` and no-JS must show the final state with all content visible.
- No parallax, no `window.addEventListener('scroll')`.

## Banned patterns (the AI-slop list)
Ticket cards, ensō rings as decoration, stat strips, ghost kanji, glow buttons, pills everywhere, em dashes in copy, an eyebrow label on every section, uniform card grids, centred gradient-blob heroes, gradients and dark washes over photos, cool blue-white grounds, bright web blue, ring-1 card outlines, rounded blocks, tinted blocks, shadows, the same two-column split repeated down a page.
Detector: `node .claude/skills/avoid-ai-design/scripts/detect.mjs src` must show 0 P0 and 0 P1 (the Wix meta string "world-class" is the one allowed exception; the hanko accent is a documented ignore of rule SD1 in `globals.css`).

## Accessibility floor
Contrast AA everywhere including text over photos, tap targets at least 44px, visible focus, one H1 per page, 16px inputs (no iOS zoom), no horizontal overflow at 320px and at 200% text size.
