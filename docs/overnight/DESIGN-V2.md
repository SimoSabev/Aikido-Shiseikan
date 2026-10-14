# Design v2: paper, ink, seal (decided 2026-10-15)

Why: the owner said the finished site still reads as AI and asked for longevity, tradition, seriousness. Three independent critics (AI-slop critic, traditional aikido teacher, art director) diagnosed it and agreed on most points. Evidence: `docs/overnight/shots/v2-before/`. This file is the reconciled spec. It changes the previously fixed palette, fonts and CTA colour at the owner's request. Everything else in `CLAUDE.md` stays.

## What read as AI (agreed by all three)
1. Unbounded (extended geometric, B-shaped Cyrillic) at the same heavy weight for every heading: the "startup free font" look.
2. Cool blue-white ground, bright web blue CTA (#0077b8), a saturated blue sign-up slab, purple-black ink: the Tailwind kit.
3. Same padding for every section, the same "title left / text right" split four times, alternating white and grey stripes: no pauses, nothing weightier than anything else.
4. UI-card hero with chevron list rows; pastel calendar widget with rounded tiles and coloured top bars; four-photo "how it works" strip; three-card news grid made of Wix posters; empty-looking map; photos with unrelated colour casts (orange curtain, yellow hall) next to a blue palette.

## Decisions
### Fonts (next/font/google, both verified with a Cyrillic subset)
- **Source Serif 4** (variable, axes opsz): headings, lead, body prose, captions, schedule times. `subsets: ["latin","cyrillic"]`, `axes: ["opsz"]`, `display: "swap"`, `variable: "--font-serif"`.
- **Source Sans 3** (variable): nav, buttons, labels, form fields, dates, day names. `subsets: ["latin","cyrillic"]`, `variable: "--font-ui"`.
- Remove Unbounded and Onest. Keep `html lang="bg"` / `en` so Bulgarian letterforms apply. Check Cyrillic italics render; use italic only for the harmony statement and captions.
- Scale: H1 `clamp(2.5rem, 1.6rem + 3.4vw, 4.25rem)` / 1.06, weight 400, tracking -0.012em. H2 `clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem)` / 1.15, 400. H3 1.375rem / 1.3, 600. Lead 1.3125rem / 1.55. Body 1.125rem (18px) / 1.65, measure 62ch. UI 1rem, 500; buttons 600, tracking +0.01em. Captions and dates 0.9375rem (never below 15px). No heading weight above 600, no uppercase tracking labels, no eyebrow classes. Weekday names small caps with +0.06em. Times: serif 500, 1.625rem, `font-variant-numeric: lining-nums tabular-nums`.

### Colour tokens (keep the existing variable NAMES where possible, change the values)
| Role | Old | New | Contrast |
|---|---|---|---|
| ground `--washi` | #f4f7f9 | **paper #f3eee3** | ink 14.7:1 |
| band `--washi-2` | #e8eef2 | **paper-deep #e9e1d1** | ink 13.1:1 |
| mat/form/map frame `--white` for cards | #fff | **card #faf7f0** | |
| text `--sumi` / `--ink` | #281a39 | **sumi #1e1b22** | 14.7:1 on paper |
| `--ink-soft` | #4f4560 | **#4a4540** | 8.2:1 on paper, 7.3 on paper-deep |
| `--ink-faint` | #6b6275 | **#6b645b** | 5.0:1 on paper ONLY (never on paper-deep or photos) |
| action and links `--cta`, `--ai` | #0077b8 / #005e9d | **indigo cloth #1f3b5a** (hover #16293f) | 9.9:1 on paper; card-colour text on it 10.7:1 |
| `--ai-deep` | #0b2f52 | #16293f | |
| hanko (new `--hanko`) | #b4483a | **#a8392b**, used ONLY for the 3px mark beside the next class, the active-nav 2px underline, and the "next class" word | 5.5:1 on paper |
| rule (new `--rule`) | | rgba(30,27,34,.22) hairlines, 1px | decorative |
| `--sora`, `--mist` | sky/mist | remove as UI colours (sky stays only in the wordmark and as the morning-class key) | |
Class kinds keep their hex values (kids #0f7a70, morning #4fa9d8, adults #005e9d, family #5b4a9b) but appear ONLY as a 10px square / 4px bar beside the entry, never as a tinted block. Text is always sumi. Sky is under 3:1: the swatch never carries meaning alone, the label sits beside it.
No gradients, no shadows, no ring-1 card outlines. Radius: 0 on photos, blocks and cards; 2px on buttons and inputs.
The sign-up slab stops being blue: it is a paper-deep section.

### Spacing and rhythm
- 4px base. Scale: 4, 8, 12, 16, 24, 32, 48, 72, 112, 176 as tokens `--s-1..--s-10` plus section tokens `--tight` clamp(3rem,2.5rem+2vw,4.5rem), `--major` clamp(5rem,4rem+4vw,7.5rem), `--pause` clamp(7rem,5rem+8vw,11rem). Gutter 32 (mobile 20). Container max 1200px.
- Home order and grounds (top/bottom padding, each with its OWN composition, no two neighbours alike):
  1. Hero: full-bleed B/W photo, a flush square-cornered paper sheet (no floating rounded card), content = dojo kicker line (plain sans), H1, one-sentence lead, the one button, the phone, ONE plain line "Следваща тренировка: ..." (a link with `?slot=`). The three chevron rows leave the hero (they live in the schedule). Keep the existing entrance mechanics (motion.css), adapt selectors if markup changes.
  2. Schedule (paper, --major/--tight): printed timetable.
  3. First class (paper-deep): one wide empty-hall plate, then a numbered ruled list of four steps (5/7 split, hairlines between).
  4. Statement (paper, --pause/--pause): the emptiest section. One centred 38rem column, the dojo's own harmony statement in serif italic, no heading column, no band. Then the definition line below.
  5. Instructor (paper): mounted plate bleeding toward the left edge (5 cols), imprint (6 cols) as a definition list: role, rank, "практикува от 1990" (as confirmed), AWA; one caption under the plate.
  6. FAQ (paper): heading above, questions in a ruled single column; Phosphor Plus/Minus (light) instead of chevrons.
  7. Sign-up (paper-deep): double-rule opening, H2, copy 4 cols and the form 7 cols; ruled fields.
  8. News: a ruled text list (date, title, one-line excerpt), no thumbnails on the index.
  9. Gallery: five mounted plates of different widths, asymmetric.
- Chapter openings: a double rule (3px sumi, 4px gap, 1px sumi) above H2, replacing every eyebrow. This is the only ornament (plus the hanko mark).
- Inner pages: type-led head (H1, lead, double rule), 96 above and 72 below, an optional mounted plate in the margin or under the lead; no cropped face bands.

### Photography (every real dojo photo, hero included)
- `filter: grayscale(1) sepia(0.12) contrast(1.06) brightness(0.98)`; on a paper-coloured wrapper. No colour on hover. Radius 0.
- Frames: hero unframed full-bleed; gallery/instructor/panorama are mounted plates (card #faf7f0 mat 10px + 1px rgba(30,27,34,.14) border) with a factual caption below (serif italic 0.95rem, taken from alt text; no invented names).
- News posters and flyers are documents, not photographs: no filter, shown only inside their post at natural proportions on a paper-deep mat with a hairline. Not on the news index, not on the home.
- Map: same filter on the iframe (`grayscale(1) contrast(.95)`), 4:3, loaded as the footer nears the viewport (already lazy), framed like a plate.
- Placement: hero hero-throw-bw-1; first-class panorama dojo-hall-warm-2; instructor kids-group-sensei (OWNER-CONFIRM children's consent, Q46); gallery: adults-hakama-throw (wide), kids-class-wide, adults-wrist-grab, seminar-seiza-bw, kids-ukemi-help. Never: kids-pin-*, kids-parents-group, dark grainy seminar-group.
- Check the wordmark (pale blue script) on paper and card at header size; do not shrink or alter it.

### Components
- Buttons: indigo fill, card-colour text, 56px tall (header 44px), radius 2px, no shadow, press moves 1px / scale .98. Secondary actions are underlined text links with a light Phosphor ArrowRight, not outlined boxes.
- Schedule = printed notice: one row per weekday, 9rem day label (small caps, serif), then entries inline: 10px kind square, serif time, label in sans, whole entry a 44px `?slot=` link with underline on hover. Rest days one quiet italic line. One legend line of four text labels. Phones: stacked rows. No fills, tints, rounded tiles.
- FAQ: native `<details>`, serif 1.25rem questions, hairlines. News: ruled list. Forms: fields as 56px ruled lines (bottom border 1px sumi/60), labels above, 16px, visible focus ring (indigo, 2px, offset 3px), the privacy sentence once, drop repeated "(задължително)" words (mark the optional ones instead).
- Header: paper, 1px rule, wordmark left, nav in sans 500, active item 2px hanko underline, one indigo CTA, EN as plain text. Footer = colophon on paper-deep: wordmark, address in serif as a small block, phone, email, nav in one row, the framed map; no duplicate CTA or slogan sentence.
- CTA appears only in header, hero, sign-up form, mobile bar, and as the final text link on inner pages.

### Must keep (unchanged)
Real photos only, no AI images; all copy, facts, URLs, meta, JSON-LD; the single CTA label; the B/W hero photograph; the original wordmark file; `?slot=` flows; class-kind hexes; FAQ native details; Phosphor only; motion rules (slow entrance in the first section only, CSS-only, reduced motion/no JS final state, no scroll listeners); 17px+ body, 44px targets, AA contrast; light overall ground.

### Risks to check after building
Cyrillic italic and Bulgarian letterforms under `lang="bg"`; wordmark visibility on paper; kids photos feel severe in monochrome (check with the parent critic); indigo CTA must stay the only filled object per screen; font weight on LCP (preload only the needed weights/subsets); contrast of ink-faint (paper only).
