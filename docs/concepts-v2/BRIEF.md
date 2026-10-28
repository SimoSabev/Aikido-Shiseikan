# Brief v2: 20 full-site concepts with their own visual systems (Shiseikan Aikido Dojo)

Owner's request (2026-10-28): a second round of 20 concepts for the whole dojo website. Round one (`docs/concepts-20/`) differed only in layout, positions, animation and form; as design they were all the same pale-blue template with the same type feel, boxes and cards. Round two must be **20 different visual systems**: typeface pair, colour system, composition principle, photo treatment, motion, one memorable signature, and site architecture. Modern, original, finished to the last detail, and as good on a phone as on a desktop. The production site in `src/` does not change.

Workspace: `docs/concepts-v2/` (photos `assets/photos/`, logo `assets/brand/`, partner logos `assets/partners/`, concepts `concepts/NN-slug.html`, screenshots `shots/NN/`, tools `tools/`). Research: `research.md` (principles, references, anti-slop checklist, fonts). Specs: `SPECS.md`.

## What changed versus the production brand (for this round only)
The owner lifts these production rules: light-only design, no gradients, no shadows, Golos Text only, 1px rules, black-and-white hero photo. A concept MAY use dark or mixed themes, depth, texture, grain, bold colour systems, expressive type, gradients and shadows, when they are done well and feel like a serious traditional dojo. "Done well" means: with intent, restraint and craft, never as decoration dropped on a template.

## What stays mandatory
- **Blue dojo identity and martial-arts seriousness.** The logo blues are the anchor: action `#00589a`, wave `#0088c0`, sky `#68b0d8`, ink `#0e1c2b`. Each concept develops them its own way (dominant, accent, or quiet), but the site must feel like OUR dojo. Not playful, not fitness, not MMA, not gaming, not startup.
- **Clear, short, simple.** A parent understands within 5 seconds what this is, for whom, and how to sign up. Short sentences, obvious navigation, one action.
- **One CTA label:** „Запиши се безплатно“. Secondary actions are plain links („Виж програмата“, „Обади се“).
- **Only real photos** from `../assets/photos/` (colour webp, list below), mostly the colour ones. Treatments (duotone, masks, grain, contrast, crops, blend modes) are allowed but the photo stays recognisable and honest. No AI images, no old Wix library images, no stock. Logo: the original files only, never re-typeset.
- **Accessibility:** AA contrast (4.5:1 body, 3:1 large), tap targets ≥ 44 px, visible focus, `prefers-reduced-motion` respected, all content visible without JS (first view rendered, forms visible), `lang="bg"`, alt on every photo (use the alt from the pack), one H1 per view, labels on every field.
- **All text in Bulgarian.** No em dashes (—) in copy; use a comma, a full stop or a colon. No emoji. No lorem, no TODO, no placeholder text.
- **Facts:** only the content pack below (taken verbatim from `dojo/`). No invented prices, ages, counts, years, reviews, testimonials, ratings, certifications, member numbers, "since X" badges beyond the confirmed ones.
- **Class kinds:** only Деца, Възрастни, Възрастни сутрин, Смесена (Sunday, children and adults together). Never „семейно“ or „family“.
- **Hard limits:** no deploy, no push, no messages to anyone, nothing outside the repo folder, do not touch `src/` or the Wix site.

## Content pack (Bulgarian, real; use verbatim or shorten without changing meaning)
- Name: Шисейкан Айкидо Доджо, Варна. Brand: Aikidoshiseikan. Kanji allowed as small typographic content: 合氣道 (айкидо), 道場 (доджо), 誠 (искреност, the „сей“ in Шисейкан is a confirmed reading only for 誠; do not translate the whole name).
- Hero line (confirmed): „Айкидо във Варна, при Сенсей Тодор Гетов.“ Offer: „Първата тренировка е безплатна.“ Audience: „За деца и възрастни. Не са нужни опит и специална подготовка.“
- Credentials: „VI дан Айкикай, практикува айкидо от 1990 г. Шисейкан е част от Aikido World Alliance.“
- Instructor imprint: Роля: Основател и главен инструктор на Шисейкан Айкидо Доджо. Степен: VI дан Айкикай. Практикува айкидо: от 1990 г. Организация: Aikido World Alliance (AWA), основана през 2005 г. от Шихан Андрю Сато, VII дан Айкикай. Short bio: „Тодор Гетов е главен инструктор на Шисейкан Айкидо Доджо, VI дан Айкикай. Практикува айкидо от 1990 г.“ Teaching style (the dojo's words): „стабилна техническа основа и дългосрочен напредък в практиката“.
- Lineage context (from the dojo's seminar post): Шихан Андрю Сато, VII дан Айкикай, основател и главен инструктор на AWA (2005), започва айкидо през 1977 г. при Шихан Фумио Тойода; преподава в Kiku Matsu Dojo, Чикаго. Леонардо Х. Саканаши, VI дан Айкикай (2020, Хомбу Доджо), води CDA Aikikai от 2012 г. AWA: „една от малкото организации в САЩ с пряка връзка с Айкикай Хомбу Доджо в Токио“ and „над 50 доджо по света“ (both are the post's own claims; quote as such or omit).
- Philosophy (the dojo's own words): „Айкидо е традиционно японско бойно изкуство, създадено от О’Сенсей Морихей Уешиба.“ „Обучението в айкидо не акцентува към боя и състезателния принцип. Подпомагат се лидерските умения, работата в екип и вземането на решения, за които се носи отговорност.“ „Бойните знания развиват защитните навици и поведението в житейски ситуации.“
- Audiences: Деца: „Координация, дисциплина и самообладание.“ Възрастни: „Сутрешни, вечерни и уикенд тренировки за поддържане на форма и техника.“ Смесена: „В неделя от 10:00 децата и възрастните тренират заедно.“
- Weekly timetable (every class is 1 hour; понеделник и петък: почивен ден):
  - Вторник: 07:00–08:00 Възрастни сутрин; 19:00–20:00 Деца; 20:00–21:00 Възрастни
  - Сряда: 20:00–21:00 Възрастни
  - Четвъртък: 07:00–08:00 Възрастни сутрин; 19:00–20:00 Деца; 20:00–21:00 Възрастни
  - Събота: 10:00–11:00 Възрастни
  - Неделя: 10:00–11:00 Смесена (деца и възрастни заедно)
  - "Today"/"next class" may be computed in JS from the real weekday and time (Europe/Sofia); no-JS shows the plain week.
- First class, what happens next (4 steps): 1 Изпращате заявка: „Име, телефон и възраст. Можете да изберете и час от програмата.“ 2 Обаждаме се: „Ще ви се обадим, за да изберем удобен ден и група.“ 3 Идвате с удобни дрехи: „Спортен екип е достатъчен. Кимоно не е нужно за първата тренировка.“ 4 Решавате спокойно: „Първата тренировка е безплатна. Ако ви хареса, продължавате в група.“
- Beginners course (Курс за начинаещи): „Курсът е подходящ за жени и мъже без опит в Айкидо и не изисква специални физически способности. След завършване на курса участниците могат да продължат обучението си в редовните занимания към клуба.“ „За датите на следващия курс се обадете на +359 888 005561.“ (No dates, prices or lengths.)
- FAQ (6): Какво да облека на първата тренировка? „Достатъчен е спортен екип. Кимоно не е нужно за първата тренировка.“ / Трябва ли да съм във форма или гъвкав? „Не. Не са нужни опит и специална подготовка. Заниманията развиват координация, гъвкавост и издръжливост.“ / Наистина ли първата тренировка е безплатна? „Първата тренировка е безплатна. Елате, вижте залата и решете спокойно.“ / Защо няма състезания? (the philosophy answer above) / Как да се запиша? „Попълнете формуляра или се обадете на +359 888 005561. Ще ви се обадим, за да изберем удобен ден.“ / Мога ли първо да се обадя? „Да. Обадете се на +359 888 005561. Това е телефонът на главния инструктор Тодор Гетов.“
- Etiquette and terms (general aikido knowledge, safe to use in short glossary form): рей (поклон), сейза (седеж на колене), укеми (падане), уке и наге (партньорите), кейкоги (тренировъчно облекло), хакама, татами, доджо, Сенсей, Шихан, О’Сенсей. Keep it short and respectful; no invented dojo rules.
- News and seminars (title, date, excerpt where known):
  - Годишен Летен семинар по Айкидо – Варна, България (5–7 юни 2026), публикувано 14 юли 2026: „От 5 до 7 юни 2026 г. Шисейкан Айкидо Доджо (AWA) посрещна гости от цял свят на годишния си международен летен лагер във Варна, с Shihan Andrew Sato, Leonardo Sakanashi и Тодор Гетов.“
  - Ролята на партньорствата в айкидо, 23 юни 2026.
  - Нов Курс за начинаещи - малки и големи, 12 октомври 2025.
  - Искате да се научите да се защитавате...? Елате и вижте какво предлага Айкидо за вас!, 5 септември 2025.
  - Запишете детето си в група за начинаещи по Айкидо!, 6 март 2025.
  - 30 години Шисейкан Айкидо Доджо, 25 януари 2025: „Летен лагер и инструкторски семинар Шихан А. Сато (7.дан) - 25 години в България.“
  - Семинар в Гърция (7-10.11.2024 г.), 17 ноември 2024: seminar with the halls „Budo Life“ and „The Dojo Athens“.
  - Нова група за начинаещи, 24 октомври 2024: „Запишете се за нашата нова група за начинаещи. Вторник и четвъртък от 7:00.“
  (Do not invent article bodies. A news view shows titles, dates, excerpts and a „Прочети“ link that may open an in-page article view with only the known excerpt.)
- Contact: ул. „Петко Стайнов“ 3, ССБ „Успех“, ет. 4, Варна. Телефон +359 888 005561 (visible text; `tel:+359888005561`). Имейл shiseikan.dojo.varna@gmail.com. Google Maps: https://www.google.com/maps/search/?api=1&query=43.228467%2C27.897263 (new tab; no map iframe).
- Partners (Партньори), logos in `../assets/partners/`: Top Rent-a-Car (top-rent-a-car.png, https://toprentacar.bg/), Бул Имот (bul-imot.png, https://bulimot.imot.bg/), Силекс Арт (silex-art.png, https://www.silexart.com/), Plasico IT Superstore (plasico.png, https://plasico.bg/), Enterpryze Consulting (enterpryze-consulting.png, https://enterpryzeconsulting.com/), ПИАР Петров Строй (pr-petrov-stroy.png), Brevco (brevco.png, https://brevcoservices.com/), Fly Ticket (fly-ticket.png), Click & Rent (click-and-rent.png, https://clickandrent.bg/). Logos are colour PNGs with transparency on a light ground; on a dark theme place them on a light panel.
- Members: a quiet link „Вход за членове“ (no fake login). EN: a visible „EN“ link pointing to the same page (`aria-disabled="true"`), no translation needed.
- Privacy: „Използваме данните само за да се свържем с вас.“ and a link „Политика за поверителност“ (may open a short modal or section stating that).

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
- shihan-sato-1.webp 759x900 | „Шихан Андрю Сато пред калиграфия“ | 45% 35% | lineage only, show at ≤ 380 px wide
News/seminar only (grainier or another hall):
- seminar-group-sensei.webp | „Група от семинар пред олтара“
- seminar-group-2.webp 1800x830 | „Групова снимка от семинар“
- seminar-practice-2.webp 1800x830 | „Двойки тренират на семинар“
- sakanashi-throw-3.webp | „Хвърляне на семинар с Леонардо Саканаши“ (red curtain; never as a hero)
Photo notes: many shots have a warm orange curtain and yellow walls. Frame them on purpose (your colour system decides: cool panels, dark grounds, duotone, a mask). Use `object-fit: cover` with the focal point. Do not use the same photo twice in one concept. Logo files: `../assets/brand/wordmark.png` (1600x455, transparent, dark blue wordmark with wave), `../assets/brand/mark.png` (762x751, the wave mark), `../assets/brand/logo.png` (965x1080, stacked). On dark grounds the dark-blue wordmark needs a light panel or `filter: brightness()`/`invert` is NOT allowed on the logo: use a light panel or the mark alone.

## Build spec for one concept file
- Path: `docs/concepts-v2/concepts/NN-slug.html` (NN two digits). One standalone HTML document: `<!doctype html>`, `<html lang="bg">`, charset, viewport, `<title>NN · Name · Шисейкан</title>`, Google Fonts `<link>` (families from the spec, Cyrillic, `display=swap`), one inline `<style>`, one inline `<script>` (vanilla JS, no libraries, no external scripts). Images via `../assets/...` only. Size under 150 KB. Inline SVG is fine for marks, rules and masks.
- The WHOLE SITE in this one file, with real content, every area finished:
  1. Начало: hero with the headline, the offer, the CTA, the phone; next classes; who trains (деца / възрастни / смесена); philosophy; the instructor; first-class steps; FAQ; news teaser; partners teaser.
  2. Програма: the full week readable at a glance; a way to narrow by audience (Деца / Възрастни / Възрастни сутрин / Смесена / Всички); every class is clickable and preselects itself in the form („Избран час: Вторник 19:00, Деца“).
  3. Курс за начинаещи.
  4. Безплатна тренировка: the form (Име, Телефон, Възраст, optional група, optional chosen class with a clear button), inline validation (name required; Bulgarian phone like 08xx xxx xxx or +359…; age 3 to 99), submit handled in JS with preventDefault, success state „Благодарим! Ще ви се обадим на {телефон}.“ plus „(Концепция: заявката не се изпраща.)“; the 4 steps; the phone as the other way; the privacy line.
  5. Сенсей и доджото: instructor, AWA lineage, philosophy, the hall, etiquette glossary.
  6. Новини и семинари: the list (titles, dates, excerpts); optionally one article view.
  7. Контакти и партньори: address, phone, email, map link, hours summary, partner logos, „Вход за членове“, privacy.
- Architecture is the concept's own choice (one long scroll, hash-routed views with `data-view` + `hidden`, split panes, index page, a spread/poster system, a vertical rail, a chapter book…). Every nav item works. If JS views are used, the first view (home) renders without JS and the form is reachable without JS (e.g. all views stacked in `<noscript>` mode or the router only hides views once JS runs).
- Responsive: designed for 1440 desktop AND 390 phone (fine from 360 to 1920). No horizontal overflow. Phone navigation designed on purpose. Fixed/sticky bars never cover content; respect `env(safe-area-inset-*)`.
- Modern CSS is encouraged where it degrades gracefully: `clamp()` fluid type, container queries, `:has()`, subgrid, `color-mix()`, `text-wrap: balance`, `@property`, scroll-driven animations (`animation-timeline: view()`) behind `@supports`, View Transitions API for view changes with a fallback.
- Motion: purposeful; entrances, reveals, press feedback, hover; `transform`, `opacity`, `clip-path`, `filter` only; never block reading; everything at rest is visible without JS and with reduced motion.
- Self-check: `node docs/concepts-v2/tools/shot.mjs docs/concepts-v2/concepts/NN-slug.html docs/concepts-v2/shots/NN` then LOOK at the small screenshots (`shots/NN/NN-slug-1440-fold-small.png`, `-390-fold-small.png`, `-1440-full-small.png`, `-390-full-small.png`) and fix every `problems` entry in the JSON until `"ok": true`.

## Quality bar (how concepts are judged)
1. Visual system: a real, coherent system (type, colour, composition, photo treatment, motion, signature), not a reskin or a template.
2. Modern and original: would hold up on Siteinspire or Awwwards in 2026; no AI-slop tells (see `research.md` checklist).
3. Dojo fit: serious, traditional, blue identity felt, respectful of the art.
4. Clarity: 5-second test for a parent and for a nervous adult beginner.
5. Booking path: the free class is one obvious step away from anywhere; the timetable is readable at a glance and books.
6. Craft: typography, rhythm, alignment, states, photo handling, phone layout as good as desktop.
7. Completeness and compliance: every area present and working, `shot.mjs` ok, only confirmed facts, only real photos.
