# Final brief: the professional Shiseikan site (round 3)

Date: 2026-11-05. Owner's verdict on concept 21 (the film + paper hybrid): not professional, looks bad, the animation is bad, the logo is wrong, do not mix concepts. Owner's instruction: work alone, look at professional sites (also martial arts) and at how marketing leaders get people to come, make several versions, review critically until the result is genuinely professional, use our logo, make it easy for people to come.

Owner's ranked favourites from round two (gallery numbers): 1 Хартия, 2 Плоскости, 3 Хоризонт, 4 Вестник, 5 Плакат, 6 Татами. The three variants of this round are the top three directions, each PURE (one system, no borrowing from the others, no film, no scroll animation).

Read also: `docs/concepts-v2/BRIEF.md` (facts, content pack, photo pack with alt texts and focal points; still binding), `docs/concepts-v2/final/research-conversion.md` (what professional sites and conversion experts do; binding where it applies).

## Why round two looked unprofessional (fix all of these)
1. **Bulgarian handwriting letterforms.** With `lang="bg"` most Google fonts switch to Bulgarian localised forms (д like g, т like m, в like б). On screen it reads as handwriting. Fix: `html{font-feature-settings:"locl" 0}` and repeat `"locl" 0` in every rule that sets its own `font-feature-settings` (e.g. `"locl" 0, "tnum" 1`). Verified in Chrome: with it, Cormorant Garamond and Manrope render standard Cyrillic.
2. **No grid.** Text blocks floated in empty space with different left edges. Fix: one 12-column grid (max content width 1240px, gutters 32px desktop / 20px phone, page margin `clamp(20px, 5vw, 64px)`), every block snaps to it, consistent left edges.
3. **Random rhythm.** Fix: an 8pt spacing scale (8, 16, 24, 32, 48, 64, 96, 128); section padding 112px desktop / 64px phone; the same section pattern repeated with intent.
4. **Muddy photos.** Multiply, duotone or tints on the warm orange-curtain photos made them brown. Fix: true colour only, no blend modes, no filters, square corners, a small set of fixed aspect ratios (3:2, 4:5, 16:9), `object-position` from the pack.
5. **Weak logo.** Fix: the full stacked logo (wave with 誠 + SHISEIKAN AIKIDO DOJO), exactly as on aikidoshiseikan.com: `../assets/brand/logo-full-480.webp` (480x537, transparent; `logo-full-240.webp` for small sizes). Header: 72 to 80px tall on desktop, 48 to 52px on phones, always on a light ground (it has dark-blue lettering). Footer: 120 to 140px. Never re-typeset, never only the wordmark, never recolour or filter.
6. **Gimmicks.** No film, no pinned scenes, no entrance or scroll animation, no parallax. Motion is limited to colour/underline transitions of 150ms or less on hover and focus, plus `prefers-reduced-motion` that removes them.
7. **Too long and repetitive.** Fix: a real multi-page structure (hash views) with a focused home page.

## What every variant must have (conversion, from how strong local-service and martial-arts sites work)
- **Header:** logo, 6 nav items (Програма, Курс за начинаещи, Сенсей и доджото, Новини, Контакти, and the CTA button „Запиши се безплатно“), the phone number visible on desktop. Phone: logo, a 44px+ „Меню“ button opening a full-screen menu (with the CTA and phone at the bottom), and after the first screen a fixed bottom bar with „Запиши се безплатно“ and „Обади се“ (56px + safe-area inset, body padding so it never covers content, hidden while the form is on screen).
- **Home, in this order:**
  1. Hero: H1 „Айкидо във Варна, при Сенсей Тодор Гетов.“, the offer „Първата тренировка е безплатна.“, the audience line „За деца и възрастни. Не са нужни опит и специална подготовка.“, the primary CTA, the phone as a link, a trust line „VI дан Айкикай, практикува айкидо от 1990 г. Шисейкан е част от Aikido World Alliance.“, one strong real photo. Must pass the 5-second test at 1440 and at 390 (all of it above the fold on both).
  2. Next classes: the next three classes computed from the real weekday and time in Europe/Sofia, each clickable and booking that class; „Цялата програма“.
  3. Choose your path: Деца, Възрастни (incl. Възрастни сутрин), Смесена: what each is (pack text), when (times), one CTA each that preselects the group in the form.
  4. What happens at the first class: the 4 steps + what to wear („Спортен екип е достатъчен. Кимоно не е нужно за първата тренировка.“). This is the main reassurance for nervous adults and parents.
  5. The teacher: Сенсей Тодор Гетов, the imprint (role, VI дан Айкикай, от 1990 г., AWA), photo kids-group-sensei.
  6. Philosophy: one short block in the dojo's own words (why no competitions).
  7. FAQ: the 6 questions as accessible `<details>` (works without JS).
  8. Where we are: address, phone, email, hours summary, Google Maps link (new tab).
  9. News teaser (3 latest), partners strip (logos on light ground).
  10. Final CTA band, footer (logo, address, phone, email, nav, „Вход за членове“, privacy, EN link with aria-disabled).
- **Inner views:** Програма (week at a glance, filter Всички / Деца / Възрастни / Възрастни сутрин / Смесена, every class books; today marked), Курс за начинаещи, Безплатна тренировка (form + steps + phone + privacy), Сенсей и доджото (bio, AWA lineage with shihan-sato-1 at most 380px wide, philosophy, the hall, etiquette glossary), Новини и семинари (list; „Прочети“ opens an article view with only the known excerpt; others say „Пълният текст е в сайта на доджото.“), Контакти и партньори (all 9 partner logos with links, map link, hours, members link, privacy). Every inner view starts with its H1 and ends with the CTA band.
- **Form:** Име, Телефон, Възраст, група (по избор), избран час (по избор, shown as „Избран час: Вторник 19:00, Деца“ with „Изчисти“). Validation inline (name required; phone 08xx xxx xxx or +359…; age 3 to 99) with clear Bulgarian messages, `aria-invalid`, focus to the first error. Success: „Благодарим! Ще ви се обадим на {телефон}.“ + „(Концепция: заявката не се изпраща.)“. Without JS the form is visible and the page offers the phone.
- **Trust without inventing:** rank, year, AWA membership, the head instructor's own phone, real photos of real classes, the address, the partners. Never testimonials, numbers of students, prices, ages, ratings.

## The three variants (each pure)
### V1 Хартия (`22-final-hartiya.html`)
Warm paper `#f4efe5`, panel `#fbf8f1` (form, cards), rule `rgb(14 28 43 / .14)`, ink `#0e1c2b`, ink-soft `#3e4c5c`, action blue `#00589a` (hover `#004a84`), wave `#0088c0` for focus rings and small marks. Display: Cormorant Garamond 600/700 (only at 32px and larger; H1 word „Айкидо“ in blue at 120 to 160px desktop, 72 to 88px phone; the rest of the H1 in ink); text and UI: Manrope 400/500/600/700 at 17 to 18px body. Signature: the one large blue serif word and calm editorial composition with thin ink rules. No hanko, no kanji ornaments beyond small 合氣道 as typographic content.
### V2 Плоскости (`23-final-ploskosti.html`)
Planes of the logo blues as the structure: action blue `#00589a` fields with white text, cool paper `#f5f8fa` and white fields, ink `#0e1c2b`, sky `#68b0d8` only for marks. Display: Montserrat 800 (uppercase only for the one hero word „АЙКИДО“ and short labels; sentence case elsewhere); text: Fira Sans 400/500/600. Signature: confident flat colour planes with a clear 2:1 or 7:5 split, the photo cut hard against the plane edge. Must feel like a serious dojo, not a gym or a startup: restrained headings, generous white space, no pills, no badges.
### V3 Хоризонт (`24-final-horizont.html`)
A horizon line as the organising device: the hero is dark ink `#0e1c2b` above and cool paper `#f5f8fa` below, divided by a 3px wave-blue `#0088c0` line that the hero photo straddles; the rest of the site is light paper with the horizon line reused as the section divider and the active-nav marker; one dark band (philosophy) per page at most. Display: Onest 700/800; text: Literata 400/500 (body 18px). Signature: the horizon and the photo crossing it.

## Technical rules (all variants)
One standalone HTML file in `docs/concepts-v2/concepts/`, `<html lang="bg">`, one Google Fonts `<link>` with `display=swap`, one inline `<style>`, one inline `<script>` (vanilla, no libraries, no external scripts), images only from `../assets/`, under 150 KB. AA contrast (4.5:1 body, 3:1 large), every tap target at least 44x44 (links inside running text excepted), visible focus (2px wave-blue ring, 2px offset), skip link, labels, one H1 per view, `prefers-reduced-motion` media query present. Hash router: `data-view` + `hidden`, Back works, focus moves to the view's H1, the home view renders without JS (only JS hides the other views). Bulgarian only. No em dashes (—) in copy, no emoji, no lorem, no invented facts, only Деца / Възрастни / Възрастни сутрин / Смесена, the one CTA label „Запиши се безплатно“. Each photo at most once per file.

## Verification (run from the repo root)
- `node docs/concepts-v2/tools/shot.mjs docs/concepts-v2/concepts/<file> docs/concepts-v2/shots/<NN>` until `"ok": true`.
- `node docs/concepts-v2/tools/flows.mjs <NN>`: „Избран час: …“ after the pick, "refused" for invalid input, "success with phone".
- `node docs/concepts-v2/tools/views.mjs docs/concepts-v2/concepts/<file> <NN>` and LOOK at `shots/<NN>/views/home-1440.png`, `pages-1440.png`, `phone.png`. These sheets are what the critics judge.
