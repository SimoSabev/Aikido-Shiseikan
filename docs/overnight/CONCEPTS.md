# Layout concepts (P3)

Four live home pages in the guarded lab route (`/lab/hall`, `/lab/week`, `/lab/first-class`, `/lab/editorial`; built with `LAB=1`). Screenshots: `docs/overnight/shots/concepts/<slug>-1440.png`, `<slug>-390.png` (full page) and `<slug>-1440-fold.png`, `<slug>-390-fold.png` (first screen). All respect the owner's fixed decisions (`dojo/brand.md`): light, real photo, no slop patterns, one CTA label, `?slot=` booking.

## 1. hall: "Зала" (calm, wide, photo-led)
- Idea: the dojo as a place. One full-bleed photograph is the whole first screen; a solid washi panel carries the offer. Long quiet photographic plates separate short text blocks.
- Hero: hero-throw-bw-1 full-bleed, solid light panel bottom-left (desktop), photo then panel (phone); next 3 real classes inside the panel.
- Rhythm: wide, slow, few elements per screen; schedule as a calm wide grid; horizontal 4-step first-class row; one large instructor photo; indigo sign-up band.
- Motion: slow photo entrance only (the one big motion), light reveals elsewhere.
- Header implication: transparent-on-photo is NOT allowed (contrast); a solid washi header with a hairline, wordmark left, text nav, one button right.
- Footer implication: wide, quiet, address and phone first, the one button repeated, a plain next-class line.
- Inner pages: a short photographic band under the header (one calm photo, no text on it), then a single narrow reading column; schedule page uses the same wide grid.
- Strength: trust and calm, strongest first impression. Risk: schedule and booking come later in the scroll.

## 2. week: "Програма" (schedule-first utility)
- Idea: answer "when can I come?" first. The hero object is the live week, not a photo.
- Hero: H1 + button + reassurance + phone on the left; a large "Тази седмица" panel on the right with the next 5 classes as tappable rows, each booking that class in one tap.
- Rhythm: dense, tabular, hairline rules; text-tab audience chooser (Деца, Възрастни, Семейно); full week grid; native `<details>` FAQ from confirmed answers; form.
- Motion: light only, no big entrance (it deliberately breaks from the others).
- Header implication: compact utility header with a persistent "next class" chip and the button.
- Footer implication: a "next classes" strip and contact block, minimal decoration.
- Inner pages: tabular, list-based templates; every page can show the next-class panel in its sidebar.
- Strength: fastest path to booking, clearest for time-poor parents. Risk: least emotional, photo-light, feels like a tool.

## 3. first-class: "Първата тренировка" (story scroll)
- Idea: remove fear by showing the first class step by step; the page is the answer to "what will happen to me?".
- Hero: short photo hero with offer and button.
- Rhythm: a CSS-sticky left column (step number, title, the button) beside 6 to 7 steps with photos and 2 to 3 sentences each (sourced from `dojo/first-class.md`; DRAFT lines marked OWNER-CONFIRM); on phones the step label sits above each step. Then week, instructor, form.
- Motion: light reveals; sticky is CSS only, no scroll listeners.
- Header implication: standard header plus a slim progress cue is NOT used (no scroll listener); the sticky column carries the button.
- Footer implication: ends on a "ready? Запиши се безплатно" line and the form.
- Inner pages: same two-column narrative template for the course page; posts keep a reading column.
- Strength: best fit for nervous adult beginners and anxious parents. Risk: long page, depends on first-class facts that are still DRAFT.

## 4. editorial: "Редакция" (asymmetric, magazine)
- Idea: serious and traditional through typography and restraint: scale contrast, hairline rules, off-grid photo placements, a pull quote of the dojo's own philosophy.
- Hero: oversized H1 bleeding off the left of a 12-column grid, tall portrait-crop photo offset right overlapping the next section.
- Rhythm: numbered sections (display numerals, not eyebrows); schedule as a typographic list with coloured square keys and text labels, no boxes; instructor as a long column; form in an inset panel.
- Motion: one restrained entrance, light reveals.
- Header implication: very quiet header (wordmark, five text links, button), generous height.
- Footer implication: typographic footer with a large address line.
- Inner pages: wide margin notes, big numerals, narrow text; posts as articles with captions.
- Strength: most distinctive and most "not a template". Risk: unusual layouts are harder on small phones and for skim readers; booking is less prominent.
