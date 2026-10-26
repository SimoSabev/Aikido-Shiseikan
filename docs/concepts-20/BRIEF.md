# Brief: 20 full-site concepts for Shiseikan Aikido Dojo

Owner's request (2026-10-25): 20 front-end concepts for the whole dojo website, each a different design ARCHITECTURE (structure, navigation model, page system, layout logic), not a re-skin. Every concept is a finished, working page of the whole site, not a prototype. The owner picks one direction from them.

Workspace: `docs/concepts-20/` (photos in `assets/photos/`, logo in `assets/brand/`, partner logos in `assets/partners/`, concepts in `concepts/NN-slug.html`, screenshots in `shots/`).

## The dojo
Shiseikan Aikido Dojo (Шисейкан Айкидо Доджо), Varna, Bulgaria. Traditional aikido, Aikikai lineage, member of the Aikido World Alliance (AWA). Head instructor Sensei Todor Getov. Audience: parents of children (6+ is NOT confirmed, never state ages), adult beginners (often nervous about fitness), current members checking the timetable. The one action: book the free first class (by form or by phone).

Current production design ("Поклон" v3.1, the owner's favourite so far): light cool-white paper, ink text, saturated logo blue for the button, links and a solid sign-up band, Golos Text, one 1px ink rule opens each section, hero names the teacher, a filterable week timetable. Screenshots: `docs/redesign-v3/shots/v3.1/home-1440.png`, `програма-1440.png`, `home-390.png`. Earlier explored directions are described in `docs/redesign-v3/DIRECTIONS.md` (A "Свитък", B "Татами", C "Поклон"). A concept should beat these, not copy them.

## Guardrails (owner's words, binding)
- Keep the style of the gym: the blue dojo look and martial-arts seriousness stay. Traditional, calm, disciplined; never playful, gamer, fitness-bro or MMA.
- Fonts may change to some degree; sizing, positions and layout may change freely.
- Everything understood clearly, shortly and simply. Short sentences, obvious navigation, one clear action.
- Colours match the theme of the site (the logo blues, ink, cool white; the class-kind colours).
- Use the COLOUR photos only (the pack in `assets/photos/`). No black-and-white filters (`filter: grayscale` is forbidden), no old Wix library images, no stock, no AI images, no photos from anywhere else.

## Fixed rules (from the production brand, keep them)
- Logo: the original image `../assets/brand/wordmark.png` (wordmark with wave, 1600x400 approx., transparent) or `../assets/brand/mark.png` (the wave mark alone). Never re-typeset the logo as text.
- Palette tokens (use these; tints of them are fine):
  - paper `#f5f8fa`, paper-2 `#e8f1f7`, white `#ffffff`
  - ink `#0e1c2b`, ink-soft `#3e4c5c`, ink-faint `#5a6878` (faint only on paper-2 or lighter, ≥4.5:1)
  - action blue `#00589a` (buttons, links, solid bands; hover `#004a84`; white text on it)
  - logo wave blue `#0088c0`, sky `#68b0d8` (marks, bars, rules; NOT for body text)
  - a deep blue `#0b2f4f` may be used for one dark band or a footer (white text)
  - error `#a3261b`
  - class kinds: деца teal `#0f7a70` (tint `#d6efec`), възрастни indigo `#005e9d` (tint `#d7e6f3`), възрастни сутрин sky `#4fa9d8` (tint `#d9edf9`), смесена violet `#5b4a9b` (tint `#e4def4`). Always with a written label; colour never the only cue.
- Light grounds. A concept may use a deep-blue surface for at most one major band (plus the footer). No full dark-mode concept.
- No gradients of any kind (not even scrims over photos: put text beside photos or on a solid panel). No box-shadow or text-shadow. Focus outlines are fine.
- One CTA label for the main action: **Запиши се безплатно**. Secondary actions are plain links ("Виж програмата", "Обади се").
- Banned slop: ticket-stub cards, ensō circles, stat strips with numbers, ghost/watermark kanji, glow buttons, pill chips everywhere, em dashes (—) in copy, emoji, an eyebrow label over every section, uniform 3-card grids as the main idea, centred hero with a blob. Real calligraphy content (合氣道, 道場, 誠) is allowed only as small, meaningful typographic content, never as a huge faded background.
- No invented facts: no prices, ages, member counts, years beyond those below, testimonials, reviews, ratings, belt counts, "since X" badges, certifications. Use only the content pack below. Where a page normally needs something we do not know (price), leave it out.
- Motion: subtle and purposeful (one calm entrance at most, hover/press feedback). Transform/opacity/clip-path only. Respect `prefers-reduced-motion`. Content must be visible with no JS and at rest (no opacity:0 waiting for scroll).
- Accessibility: AA contrast, tap targets ≥44px, visible focus, one H1 per view, labels on every field, `lang="bg"`, alt text on every photo (use the alt from the pack).

## Typefaces (must support Cyrillic, Google Fonts only)
Good options: Golos Text, Onest, Manrope, Commissioner, Rubik, Montserrat, Raleway, Fira Sans, Fira Sans Condensed, IBM Plex Sans, IBM Plex Serif, PT Sans, PT Serif, Literata, Lora, Alegreya, Alegreya Sans, Noto Serif, Noto Sans, Prata, Playfair Display, Cormorant Garamond, Oswald, Roboto Condensed, Roboto Slab, Exo 2, Unbounded (display only), Yanone Kaffeesatz (no), Jost (check Cyrillic), Tenor Sans, Spectral, Noto Serif JP (for the few kanji). Avoid Inter and Space Grotesk. Max two families plus Noto Serif JP for kanji. No italics are required; avoid faux italics.

## Content pack (Bulgarian, real; use verbatim or shorten without changing meaning)
- Name: Шисейкан Айкидо Доджо, Варна. Brand: Aikidoshiseikan.
- Hero line options (confirmed): „Айкидо във Варна, при Сенсей Тодор Гетов.“ Offer: „Първата тренировка е безплатна.“ Audience: „За деца и възрастни. Не са нужни опит и специална подготовка.“
- Credentials: „VI дан Айкикай, практикува айкидо от 1990 г. Шисейкан е част от Aikido World Alliance.“
- Instructor imprint: Роля: Основател и главен инструктор на Шисейкан Айкидо Доджо. Степен: VI дан Айкикай. Практикува айкидо: от 1990 г. Организация: Aikido World Alliance (AWA), основана от Шихан Андрю Сато, VII дан Айкикай.
- Philosophy (the dojo's own words): „Айкидо е традиционно японско бойно изкуство, създадено от О’Сенсей Морихей Уешиба.“ „Обучението в айкидо не акцентува към боя и състезателния принцип. Подпомагат се лидерските умения, работата в екип и вземането на решения, за които се носи отговорност.“ „Бойните знания развиват защитните навици и поведението в житейски ситуации.“
- Audiences: Деца: „Координация, дисциплина и самообладание.“ Възрастни: „Сутрешни, вечерни и уикенд тренировки за поддържане на форма и техника.“ Смесена: „В неделя от 10:00 децата и възрастните тренират заедно.“
- Weekly timetable (every class is 1 hour; Monday and Friday: почивен ден):
  - Вторник: 07:00–08:00 Възрастни сутрин; 19:00–20:00 Деца; 20:00–21:00 Възрастни
  - Сряда: 20:00–21:00 Възрастни
  - Четвъртък: 07:00–08:00 Възрастни сутрин; 19:00–20:00 Деца; 20:00–21:00 Възрастни
  - Събота: 10:00–11:00 Възрастни
  - Неделя: 10:00–11:00 Смесена (деца и възрастни заедно)
  - "Today" may be marked using the real weekday (Europe/Sofia) in JS; no-JS shows the plain week.
- First class, what happens next (4 steps): 1 Изпращате заявка: „Име, телефон и възраст. Можете да изберете и час от програмата.“ 2 Обаждаме се: „Ще ви се обадим, за да изберем удобен ден и група.“ 3 Идвате с удобни дрехи: „Спортен екип е достатъчен. Кимоно не е нужно за първата тренировка.“ 4 Решавате спокойно: „Първата тренировка е безплатна. Ако ви хареса, продължавате в група.“
- Beginners course (Курс за начинаещи): „Курсът е подходящ за жени и мъже без опит в Айкидо и не изисква специални физически способности. След завършване на курса участниците могат да продължат обучението си в редовните занимания към клуба.“ „За датите на следващия курс се обадете на +359 888 005561.“
- FAQ (6): Какво да облека на първата тренировка? „Достатъчен е спортен екип. Кимоно не е нужно за първата тренировка.“ / Трябва ли да съм във форма или гъвкав? „Не. Не са нужни опит и специална подготовка. Заниманията развиват координация, гъвкавост и издръжливост.“ / Наистина ли първата тренировка е безплатна? „Първата тренировка е безплатна. Елате, вижте залата и решете спокойно.“ / Защо няма състезания? (philosophy answer above) / Как да се запиша? „Попълнете формуляра или се обадете на +359 888 005561. Ще ви се обадим, за да изберем удобен ден.“ / Мога ли първо да се обадя? „Да. Обадете се на +359 888 005561. Това е телефонът на главния инструктор Тодор Гетов.“
- News and seminars (title, date, excerpt where known):
  - Годишен Летен семинар по Айкидо – Варна, България (5–7 юни 2026), публикувано 14 юли 2026: „От 5 до 7 юни 2026 г. Шисейкан Айкидо Доджо (AWA) посрещна гости от цял свят на годишния си международен летен лагер във Варна, с Shihan Andrew Sato, Leonardo Sakanashi и Тодор Гетов.“
  - Ролята на партньорствата в айкидо, 23 юни 2026.
  - Нов Курс за начинаещи - малки и големи, 12 октомври 2025.
  - Искате да се научите да се защитавате...? Елате и вижте какво предлага Айкидо за вас!, 5 септември 2025.
  - Запишете детето си в група за начинаещи по Айкидо!, 6 март 2025.
  - 30 години Шисейкан Айкидо Доджо, 25 януари 2025: „Летен лагер и инструкторски семинар Шихан А. Сато (7.дан) - 25 години в България.“
  - Семинар в Гърция (7-10.11.2024 г.), 17 ноември 2024.
  - Нова група за начинаещи, 24 октомври 2024: „Запишете се за нашата нова група за начинаещи. Вторник и четвъртък от 7:00.“
  (Do not invent article bodies. A news view shows titles, dates, excerpts and a "Прочети" link; one article view may show only the summer-seminar excerpt.)
- Contact: ул. „Петко Стайнов“ 3, ССБ „Успех“, ет. 4, Варна. Телефон +359 888 005561 (show as visible text; `tel:+359888005561`). Имейл shiseikan.dojo.varna@gmail.com. Google Maps: https://www.google.com/maps/search/?api=1&query=43.228467%2C27.897263 (open in a new tab; no embedded map iframe).
- Partners (Партньори), logos in `../assets/partners/`: Top Rent-a-Car (top-rent-a-car.png), Бул Имот (bul-imot.png), Силекс Арт (silex-art.png), Plasico IT Superstore (plasico.png), Enterpryze Consulting (enterpryze-consulting.png), ПИАР Петров Строй (pr-petrov-stroy.png), Brevco (brevco.png), Fly Ticket (fly-ticket.png), Click & Rent (click-and-rent.png).
- Members (Членове): a members area exists; show only a quiet link "Вход за членове" (no fake login).
- Privacy: a short line „Използваме данните само за да се свържем с вас.“ and a link „Политика за поверителност“ (may open a short modal or section stating that).
- EN switch: a visible "EN" link is fine; it does not need to work in the concept (mark it `aria-disabled` or point it to the same page). Everything else is Bulgarian.

## Photo pack (`../assets/photos/*.webp`, colour). Alt text (BG) | focal point | use
Hero-grade:
- adults-hakama-throw.webp 1800x1198 | „Хвърляне в хакама на татамито в залата на доджото“ | 30% 50% | hero, adults
- adults-throw-1.webp 1800x1198 | „Практикуваща със син колан хвърля партньор“ | 55% 60% | hero, adults
- adults-practice-3.webp 1800x1198 | „Младеж хвърля партньор на светлото татами“ | 45% 60% | adults
- adults-seiza-line.webp 1800x1198 | „Редица практикуващи в сейза пред инструктора“ | 75% 55% | hero, about, etiquette
- adults-wrist-grab.webp 1800x1198 | „Двама практикуващи упражняват хват за китка“ | 55% 50% | adults, beginners
- dojo-hall-warm-2.webp 1600x722 (panorama) | „Слънчевата зала на доджото с татами“ | 50% 80% | about, first class, contact
- kids-class-wide.webp 1800x1350 | „Деца се покланят в голямата зала“ | 60% 65% | kids
- kids-class-hall.webp 1800x1350 | „Детска група в просторната зала“ | 60% 60% | kids
- kids-ukemi-help.webp 1800x1350 | „По-голям ученик помага на дете при падане“ | 55% 40% | kids (safety)
- kids-group-sensei.webp 1800x1198 | „Сенсей с детската група в залата“ | 45% 55% | instructor, kids
- seminar-seiza-color.webp 1800x1202 | „Редица практикуващи в сейза на семинар“ | 25% 55% | seminars, about
Secondary:
- adults-practice-1.webp | „Практикуващ над партньор след хвърляне“ | 40% 55%
- adults-practice-2.webp | „Техника за ръка отблизо“ | 50% 45%
- adults-practice-4.webp | „Момиче със син колан хвърля партньор, групата наблюдава“ | 55% 55%
- dojo-hall-warm-1.webp 1445x722 | „Празната зала, светлина по татамито“ | 50% 75%
- kids-portrait-2.webp 731x1300 portrait | „Инструкторка с бокен и малко момче пред калиграфия“ | 55% 60%
- kids-seiza-row.webp | „Редица деца в сейза“ | 60% 60%
- kids-class-line.webp | „Дете с гръб пред групата“ | 30% 70%
- shihan-sato-1.webp 759x900 | „Шихан Андрю Сато пред калиграфия“ | 45% 35% | lineage only, show at ≤380px wide
News/seminar only (grainier or another hall):
- seminar-group-sensei.webp | „Група от семинар пред олтара“
- seminar-group-2.webp 1800x830 | „Групова снимка от семинар“
- seminar-practice-2.webp 1800x830 | „Двойки тренират на семинар“
- sakanashi-throw-3.webp | „Хвърляне на семинар с Леонардо Саканаши“ (red curtain, red-blue mats: never as a hero)
Photo notes: many shots have a warm orange curtain and yellow walls; frame them with the cool palette (solid blue or white panels, generous paper), never tint or filter them. Use `object-fit: cover` with the focal point. Do not put the same photo twice in one concept. No close-ups of children's faces beyond these files.

## Build spec for one concept file
- Path: `docs/concepts-20/concepts/NN-slug.html` (NN two digits). One standalone HTML document: `<!doctype html>`, `<html lang="bg">`, charset, viewport, `<title>NN · Name · Шисейкан</title>`, Google Fonts `<link>` (Cyrillic subset), one inline `<style>`, one inline `<script>` (vanilla JS, no libraries, no external scripts). Images via relative `../assets/...` paths only. Target size under 120 KB.
- The WHOLE SITE in this one file. Required views/areas, each fully designed with real content:
  1. Начало (home): hero with the offer, the CTA, the phone; next classes; who trains (деца / възрастни / смесена); the dojo's philosophy; instructor; first-class steps; FAQ teaser or FAQ; news teaser.
  2. Програма: the full week, easy to read at a glance, with a way to narrow by audience; each class books (preselects the class in the form).
  3. Курс за начинаещи.
  4. Безплатна тренировка: the booking form (Име, Телефон, Възраст, optional група: Деца / Възрастни / Възрастни сутрин / Смесена, optional chosen class shown as „Избран час: …“ with a way to clear), inline validation (name required, Bulgarian phone like 08xx xxx xxx or +359…, age 3 to 99 digits), submit handled in JS with preventDefault, success state „Благодарим! Ще ви се обадим на {телефон}.“ plus a small honest note „(Концепция: заявката не се изпраща.)“; the 4 steps; the phone as the other way in; the privacy line.
  5. Сенсей / Доджото (instructor, AWA lineage, philosophy, the hall).
  6. Новини и семинари (list; optionally one article view).
  7. Контакти (address, phone, email, map link, the timetable hours summary), Партньори, Членове link, privacy.
- The architecture decides HOW these are organised: one long scroll, multiple JS views with a router (`data-view` + `hidden`), split panes, tabs, a dashboard, an index, a horizontal sequence, etc. Every nav item must work (no dead links; in-page anchors must exist). If you use JS views, the first view must render without JS too (or all views stacked without JS).
- Responsive: designed for 1440 desktop AND 390 phone (and fine from 360 to 1920). No horizontal page overflow. Phone navigation designed on purpose (not just a squashed desktop).
- Sticky/fixed elements must not cover content; respect safe areas.
- Self-check with the tool: `node docs/concepts-20/tools/shot.mjs docs/concepts-20/concepts/NN-slug.html docs/concepts-20/shots/NN` then LOOK at the screenshots (`shots/NN/NN-slug-1440-fold.png`, `-1440-full.png`, `-390-fold.png`, `-390-full.png`; full images are tall, crop with python PIL if needed) and fix every problem the JSON report lists (console errors, failed loads, overflow, gradients, shadows, grayscale, dead links, small targets, missing alt).

## Quality bar (how concepts are judged)
1. Architecture distinctiveness: is the structure genuinely different from the other concepts and from the current site?
2. Dojo fit: serious, traditional, blue dojo look, calm authority; respectful of the art.
3. Clarity: a parent or nervous adult understands in 5 seconds what this is, who it is for, and how to book.
4. Booking path: the free class is one obvious step away from anywhere; the timetable is easy.
5. Craft: typography, spacing rhythm, photo handling, alignment, states (hover, focus, active), phone layout.
6. Completeness: every required area present, working and finished; no placeholder text, no lorem, no TODO.
7. Rule compliance: palette, no gradients/shadows/grayscale, banned list, no invented facts.
