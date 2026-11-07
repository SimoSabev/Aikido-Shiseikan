# Brand and visual rules

Design v25 "Плоскости в движение" (planes in motion), chosen by the owner 2026-11-07 from the concept round in `docs/concepts-v2/` (decisions and reasoning: `docs/concepts-v2/DECISIONS.md`, "Версия 25"; the concept pages: `docs/concepts-v2/concepts/25/`). It replaces v3 "Поклон" (`docs/redesign-v3/DECISION.md`) and v2 "paper, ink, seal" (`docs/overnight/DESIGN-V2.md`), both kept as history. Code source of truth for tokens: `src/app/v25/tokens.css`; all styles are plain CSS in `src/app/v25/*.css`, imported in order by `src/app/globals.css`.

## Direction
The logo's blues as soft planes whose edges are the logo's wave, over real photographs of our dojo. Documentary and people-first. The landing first screen is one blue plane: our darkened photograph of Sensei's throw under the 合氣道 scroll, the word АЙКИДО, "във Варна, при Сенсей Тодор Гетов.", the offer, the one call to action and three facts (the next class among them), with the wave at its foot. Every inner page opens with the same head in small. Serious, traditional and modern; not a template, not AI slop: one grid, one spacing scale, one heading style per level, no gradients (not even scrims), no drop shadows.

## Colour tokens
| Token | Value | Use |
|---|---|---|
| `--ink` | `#0e1c2b` | text |
| `--ink2` | `#3b4958` | secondary text and the lead line |
| `--blue` | `#00589a` (hover `--blue-d` `#004a84`) | the one action colour: the button, every link, the blue planes (white on it 7.3:1) |
| `--wave` | `#0088c0` | the logo's wave blue: the focus ring and small marks, never text |
| `--sky` | `#68b0d8` | the logo's light blue: small marks and icons on blue, never text |
| `--paper` | `#f5f8fa` | quiet sections on the white ground |
| `--tint`, `--tint2` | `#f0f5f9`, `#e3edf4` | today's column, soft buttons, photo placeholders |
| `--line` | `#d4e1eb` | hairlines and field outlines |
| `--err` | `#b3261e` | form errors only |

The ground is white (`#fff`). On a blue plane text is white, the button turns white with blue text, and focus rings turn white.

Class kinds, one colour each (`--k-*`): Деца teal `#0f7a70`, Възрастни `#005e9d`, Възрастни сутрин sky `#4fa9d8`, Смесена violet `#5b4a9b` (the Sunday class, children and adults together; never "family" or "семейно"). Shown as a small square (`Mark`) or a 5px inset bar beside a written label; the week cards and the chosen class use a light tint of the kind colour with ink text. Colour is never the only cue.

## Type
Fira Sans 400 and 600 for text and interface (`--ft`), Montserrat 700 for headings (`--fd`), both with Cyrillic, via `next/font` (`src/app/fonts.ts`; only Fira is preloaded). Body 18px / 1.6, the lead line 20px. One heading style per level; hierarchy by size, not by more faces. Nothing is set italic. No uppercase tracking labels and no eyebrow per section.

## Grid, spacing, shape
- One 12-column grid, 1240px max (`.bl`), the same margins on every page; one spacing scale 8 16 24 32 48 64 96 (`--s1..--s7`), sections `--sec` 104px (72px on phones).
- Radius: photographs `--rp` 24px (20px on phones); cards, fields and buttons `--rc`/`--rb` 14px. No drop shadows, no gradients, no ring outlines.
- Where a blue plane ends, its edge is the curl of the logo's wave (`Edge`, `src/app/v25/heads.css`): a broad swell at 42% behind, the crest in front.
- A section head: the heading on the left, one supporting line on the right, on a shared baseline (`.sh`).

## Components
`src/components/v25/`: `PageHead` (the head of every inner page: photo, path home, title, one line, a row of real facts, the wave), `Go` (the one CTA unit: button, offer, phone), `Icon` (the concept's own inline SVG line icons, decorative, always beside text), `Edge` (the wave), `Week` (the timetable), `Mark` (a kind's colour square), `Groups` (who trains: kids, adults, mixed, each with a real photograph), `NextClassFact`, `NavLinks`, `LangLink`.
- The button (`.btn-blue`): blue fill, white text, 56px, `scale(.97)` on press. One label for the intent: **Запиши се безплатно** / **Book your free class**. Secondary actions are underlined text links (`.ln`) with the arrow icon.
- Forms (`src/components/booking/BookingForm.tsx`): boxed fields 58px, labels above with short hints, inline errors under the field, the class picker with its kind colours, `?slot=` preselect, the phone as the other way in.

## Timetable
`Week` (`src/components/v25/Week.tsx`, styles `src/app/v25/week.css`), filtered on the schedule page by `FilteredWeek` (Всички, Деца, Възрастни, Възрастни сутрин, Смесена). Desktop shows seven day columns of class cards, phones one block per day. Each card links to the form with that class chosen (`?slot=`). Today and the next class are marked in the browser in Europe/Sofia time; without JS every class shows with no marks. Data: `src/content/data/schedule.json` (edited in the admin), words: `src/content/week.ts`.

## Photography
See `dojo/photos.md` and the `shiseikan-photos` skill. Two treatments, both of real catalogued photographs, served from `public/media/v25/photos`:
- on a blue plane (the landing hero, every page head): black and white, darkened evenly and pre-rendered so white text passes AA on every pixel (`hero-throw-dark.webp`, `head-*.webp`, registered in `src/content/heads.ts`);
- inside a section (groups, hall, course, Sensei): the photograph as it is, in a rounded frame.
Posters and flyers are documents: unfiltered, only inside their post. The contacts map is a still plate until the visitor asks for it.

Share images (`public/media/og/*`, default `public/media/brand/og.jpg`) follow the same look, built by `python scripts/make-og.py`.

## Logo
The original Wix artwork only: `public/media/v25/brand/logo-full-240.webp` on the site, `public/media/brand/logo.png` as the master. Never re-typeset, redrawn or recoloured.

## Motion
- Heavy only in the landing first screen's entrance, once, settled by about 1.2s (`src/app/v25/motion.css`): the photograph settles from a slight scale, АЙКИДО climbs out of its mask letter by letter (35ms apart), the wave rolls in, the lines follow.
- Page heads: the same entrance lighter, settled by about .85s (photo, path, the title word by word out of its mask, the line and the facts).
- Everywhere else light: one-shot reveals (16px, `Reveals.tsx`), press feedback, hover on pointer devices only, a soft fade between pages (view transitions), the faint flowing water (観世水) on the Sensei head, which drifts only while visible.
- Transform, opacity and clip-path only; `prefers-reduced-motion` and no-JS show the final state, and a CSS failsafe reveals anything still hidden after 2.5s; no scroll listeners. Frame captures: `node scripts/frames.mjs <dir>`.

## Banned patterns (the AI-slop list)
Ensō rings, ghost kanji, glow (buttons or text), ticket cards, stat strips, pills everywhere, em dashes in copy, an eyebrow on every section, uniform card grids, centred gradient-blob heroes, gradients or washes over photos, drop shadows, faux italics, a third typeface, a re-typeset logo, the same two-column split repeated down a page.
Detector: `node .claude/skills/avoid-ai-design/scripts/detect.mjs src` must show 0 P0 and 0 P1.

## Accessibility floor
Contrast AA everywhere (white text on the darkened photographs included), tap targets at least 44px, visible focus (2px `--wave` ring, white on blue), one H1 per page, 16px+ inputs, no horizontal overflow at 320px and at 200% text size.
