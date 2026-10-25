# Brand and visual rules

Redesign v3 "Поклон" (the bow line), chosen 2026-10-15 by the critic panel on the owner's brief (`docs/redesign-v3-prompt.md`). It replaces design v2 "paper, ink, seal" (`docs/overnight/DESIGN-V2.md`, kept as history). Reasoning, votes and the full system: `docs/redesign-v3/DECISION.md`; research and motion specs: `docs/redesign-v3/research.md`. Code source of truth for tokens: `src/app/globals.css` (`:root` and `@theme inline`).

v3.1 (2026-10-25, owner's request): a more saturated palette taken from the logo's blues, the throw under the 合氣道 scroll as the hero photograph instead of the seiza line, a filterable weekly timetable, and the sign-up as a solid logo-blue band. Addendum in `docs/redesign-v3/DECISION.md`.

## Direction
Documentary and people-first. The first screen names what we are and with whom ("Айкидо във Варна, при Сенсей Тодор Гетов."), carries the offer, the one button and the teacher's credentials in one ruled row, and shows our own photograph of Sensei's throw under the 合氣道 scroll (v3.1; it replaced the seiza line at the owner's request). Light, serious, traditional and modern. Not a template, not AI slop: one grotesk, a strict grid, ink rules instead of ornaments, no gradients (not even scrims), no shadows.

## Colour tokens
| Token | Value | Use |
|---|---|---|
| paper / `--washi` | `#f5f8fa` | the ground, a cool white (ink 16.1:1) |
| paper-2 / `--washi-2` | `#e8f1f7` | day blocks in the timetable, quiet blocks |
| card / `--card` | `#ffffff` | form fields, the form card on the blue band |
| ink / `--sumi` | `#0e1c2b` | text and the 1px section rules |
| `--ink-soft` | `#3e4c5c` | secondary text (8.2:1 on paper) |
| `--ink-faint` | `#5a6878` | rest days only (5.0:1 on paper-2) |
| action / `--ai`, `--cta` | `#00589a` (hover `#004a84`) | the one button and every link, the pressed filter (6.9:1 on paper; white on it 7.3:1) |
| band / `--band` | `#00589a` | the sign-up band: white text, `--on-band-soft` `#cfe6f4` for secondary text (5.7:1), the form on a white card |
| logo blue / `--logo-blue` | `#0088c0` | the logo's wave blue, marks only: the 4px offer bar, today's column, focus ring (never text) |
| sky / `--sky` | `#68b0d8` | the logo's light blue, small marks only |
| `--error` | `#a3261b` | form errors only (6.7:1) |
| `--rule` | ink at 16% | hairlines |

Class kinds, one colour each: kids teal `#0f7a70`, morning sky `#4fa9d8`, adults indigo `#005e9d`, mixed violet `#5b4a9b` (the Sunday class, children and adults together; never "family" or "семейно"). Shown as a 10px square or a 4px bar beside a written label; the next-class rows and the chosen group in the form use the light tints `#d6efec`, `#d9edf9`, `#d7e6f3`, `#e4def4` with ink text; the timetable cards use the same tints with a 4px bar in the kind colour. Colour is never the only cue.

## Type
Golos Text (ParaType, drawn for Cyrillic), weights 400, 500, 600, via `next/font` (`src/app/fonts.ts`, variable `--font-golos`). One family; hierarchy by size and weight. Golos has no italic: nothing is set italic (no faux italics).
- H1 `clamp(2.375rem, 1.1rem + 4.8vw, 5.5rem)` / 1.0, 500, tracking -0.035em (home); inner pages `clamp(2.25rem, 1.4rem + 3vw, 4rem)`.
- H2 `clamp(1.875rem, 1.3rem + 2vw, 3.25rem)` / 1.05, 500; H3 1.375rem, 600; body 18px / 1.6, measure about 62ch; small text never below 15px. Times in tabular lining figures, 500.
- No uppercase tracking labels and no eyebrow per section.

## Spacing, shape, ornament
- 4px base: `--s-1..--s-10` (4, 8, 12, 16, 24, 32, 48, 64, 96, 128). Sections `--section` clamp(4rem, 3rem + 4vw, 7rem); `--pause` clamp(6rem, 4rem + 6vw, 10rem) once per page. Gutter clamp(1.25rem, 0.9rem + 1.5vw, 2rem). Container 1240px.
- Radius: photographs square; buttons, fields and tinted rows 2px. No shadows, no gradients, no ring outlines.
- A section opens with one 1px ink rule above its H2 (`ChapterHead`, `ChapterSplit`, `PageHero`). That rule is the only ornament.
- The button (`.btn`, `buttonClass()` in `ui.ts`): ink-blue fill, white text, 44px in the header, 56px elsewhere, `scale(.97)` on press. One label for the intent: **Запиши се безплатно** / **Book your free class**. Secondary actions are underlined text links with a Phosphor ArrowRight (`TextLink`, `linkClass`).
- Forms (`BookingForm`): boxed fields 56px, labels above, short hints, inline errors under the field, the group as four choices with their kind colour, `?slot=` preselect, the phone as the other way in, "what happens next" beside the form (`FirstSteps`).

## Timetable
`WeekSchedule` (`src/components/WeekSchedule.tsx`, styles `src/app/schedule.css`): audience buttons (Всички, Деца, Възрастни, Смесена; Възрастни includes the morning class) narrow the week; desktop shows seven day columns of cards, phones one row per class (time, group, Запази). Each card links to the form with `?slot=`. Today's day is marked with the logo-blue line and a "Днес" label after hydration; without JS every class shows.

## Photography
See `dojo/photos.md`. Every real dojo photograph is black and white (`[data-photo] img { filter: grayscale(1) contrast(1.05) }`), square, with a factual caption from the alt text. The home hero is `throw-bw-7` (portrait, desktop) and `hero-throw-bw-1` (landscape crop, phones), one `<picture>`. The footer map is grayscale. Posters and flyers are documents: unfiltered, only inside their post.

## Logo
The original Wix wordmark and wave mark (`public/media/brand/wordmark.png`, `mark.png`). Never re-typeset.

## Motion
- Big and slow only in the first home section's entrance, once, settled by about 1.2s (`src/app/motion.css`): headline lines rise in masks (0.9s, `cubic-bezier(.16,1,.3,1)`, 90ms stagger), the offer, button, credentials and next classes follow at 0.35 to 0.56s (0.5s ease-out), the photograph unrolls from the top like a hanging scroll (clip-path `inset(0 0 82% 0)` to none, 1.1s) while the image settles from a slight scale.
- Everywhere else light: one-shot reveals (350ms, 8px, 40ms stagger), press feedback, hover on pointer devices only, the phone menu sheet (300ms, none when opened from the keyboard).
- Transform, opacity and clip-path only; `prefers-reduced-motion` and no-JS show the final state; no scroll listeners. Frame captures: `node scripts/frames.mjs <dir>`.

## Banned patterns (the AI-slop list)
Ticket cards, ensō rings, stat strips, ghost kanji, glow buttons, pills everywhere, em dashes in copy, an eyebrow on every section, uniform card grids, centred gradient-blob heroes, gradients or washes over photos, shadows, faux italics, a second display face, the same two-column split repeated down a page.
Detector: `node .claude/skills/avoid-ai-design/scripts/detect.mjs src` must show 0 P0 and 0 P1.

## Accessibility floor
Contrast AA everywhere, tap targets at least 44px, visible focus (2px logo-blue ring), one H1 per page, 16px+ inputs, no horizontal overflow at 320px and at 200% text size.
