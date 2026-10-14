# Redesign v3: three directions (P2)

Design read: a redesign-overhaul of a traditional martial-arts school site for Bulgarian parents and adult beginners. The language is serious, calm and trust-first, built with native CSS on the Tailwind v4 stack, light theme only (owner decision). Dials: variance 6, motion 5, density 4.

All three use only confirmed facts (`dojo/`), real photos from `public/media/photos`, the original wordmark and wave mark, the one CTA label, `?slot=` booking, no gradients (not even scrims), no em dashes, Phosphor icons, transform/opacity/clip-path motion with a final natural state.

Shared new pieces built once and styled per direction: `BookingForm` (name, phone, age, group choice, `?slot=` preselect, inline validation, states), next-classes rows (one per audience, live in the browser).

## A. "Свитък" (the hanging scroll)
- Idea: the kakemono in our own photo (合氣道 scroll above the throw). A tall, narrow portrait plate hangs at the right like a scroll; the left is a calm printed page with a large serif headline.
- Type: Literata (serif, variable opsz, full Cyrillic) for headings and reading; Onest for interface. Paper `#f6f6f2`, ink `#16202b`, indigo `#0b4a7d` for actions.
- Hero: H1 "Традиционно айкидо във Варна" with a second line "Първата тренировка е безплатна"; a lineage line (Сенсей Тодор Гетов, VI дан Айкикай, AWA); the one button and the phone; next classes as three ruled rows under it. Photo `throw-bw-7` (portrait) unrolls top to bottom with clip-path (the scroll), headline lines rise in masks.
- Navbar: wordmark left, four text links, the button; thin rule. Mobile: full-height sheet.
- Schedule: printed timetable, one row per weekday, entries as `time, group` with a 4px kind bar; the whole entry books.
- Form: two columns, left "Какво следва" in three numbered sentences; right ruled fields.
- Footer: colophon on a deeper paper: address block, phone, hours derived from the schedule, links, AWA line.

## B. "Татами" (the mat)
- Idea: the bright white mat and the blue wave of the logo. Clean, athletic, contemporary; the owner's original type kept but used light and large.
- Type: Unbounded 300/400 (display only, never heavy) and Onest. Ground near-white `#fbfcfd`, mist `#e9f4fa`, ink `#122233`, CTA `#0077b8`.
- Hero: full-bleed landscape band (`hero-throw-bw-1`) across the top 56% of the screen; a white "mat" panel rises over its lower edge from the left with the H1 "Айкидо за деца и възрастни във Варна" and the offer line "Първата тренировка е безплатна"; on the right of the panel "Тази седмица" with the next classes in their kind colours.
- Navbar: logo, links, button, all on white; active link in CTA blue.
- Schedule: a seven-column week grid on desktop with tinted blocks per kind (light tints, dark text), a day list on phones.
- Form: a mist-tinted panel with large boxed fields (4px radius), group choice as large selectable rows.
- Footer: three columns on mist: visit (address, map link), classes (hours), dojo (links, AWA).

## C. "Поклон" (the bow line)
- Idea: a documentary, people-first page. Our photo of a long line of students in seiza says "a real dojo with real people" before any word. Swiss-style grid, one grotesk, strict and quiet.
- Type: Golos Text (ParaType, built for Cyrillic) in 400/500/600 only. Ground `#f3f4f2`, ink `#101418`, ink-blue `#0a3d66` for actions.
- Hero: H1 across the full width "Айкидо във Варна, при Сенсей Тодор Гетов" in very large type above the photo; the photo `seminar-seiza-bw` runs edge to edge under it; between them a single row: the offer sentence, the button, the phone, and a credentials sentence (VI дан Айкикай, AWA). Motion: the photo opens horizontally with clip-path like a sliding door (fusuma), words rise.
- Navbar: wordmark, links in one line, the button outlined in ink until hover? No: filled, the only filled object.
- Schedule: an agenda list (day as a large numeral-free word, classes as rows with a 10px kind square), booking link per row.
- Form: single column, centred 34rem, big 60px fields, group choice as segmented rows.
- Footer: a full-width address line in large type, then a four-column index.
