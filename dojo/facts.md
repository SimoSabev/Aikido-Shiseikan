# Facts: name, address, contact, affiliation, hours

Purpose: the one place for the dojo's basic business facts (NAP: name, address, phone), founding, affiliation, social links and weekly class times. Code stays the technical source (`src/lib/site.ts`, `src/content/schedule.ts`); this file mirrors it and records where sources disagree. Never change a fact here without updating the code and the owner-confirmed status.

Last verified: 2026-10-13

Status format: `confirmed (source: <path or URL>, <date>)` or `OWNER-CONFIRM (→ Qn in open-questions.md)`. Paths are relative to the repo root `C:\Users\User\Desktop\Shiseikan-New`.

## 1. Name

| Fact | Value | Status |
|---|---|---|
| Name, Bulgarian | Шисейкан Айкидо Доджо | confirmed (source: src/lib/site.ts `dojo.name`; Wix title, docs/wix-audit/content/home.md, 2026-10-11) |
| Name, English | Shiseikan Aikido Dojo | confirmed (source: src/lib/site.ts `dojo.nameEn`, 2026-10-13) |
| Legal brand / site brand | Aikidoshiseikan (used in titles "... \| Aikidoshiseikan", Wix site name) | confirmed (source: docs/wix-audit/api/site.json, 2026-10-11) |
| Domain | https://www.aikidoshiseikan.com | confirmed (source: src/lib/site.ts `SITE_URL`, 2026-10-13) |
| Spelling variants seen in sources | "Шисейкан Дожо" (seminar post), "Шисей Кан" (seminar post, bio paragraph), "Shiseikan Dojo" (EN meta). Use "Шисейкан Айкидо Доджо" in running text | confirmed (source: src/content/posts/годишен-летен-семинар-по-айкидо-варна-българия.md, 2026-07-14) |
| Legal entity (association, company, sole trader), registration number | not in any source | OWNER-CONFIRM (→ Q39) |

## 2. Address and map

| Fact | Value | Status |
|---|---|---|
| Address, Bulgarian | ул. „Петко Стайнов“ 3, ССБ „Успех“, ет. 4, Варна | confirmed (source: src/lib/site.ts `dojo.address.bg`; live Wix page https://www.aikidoshiseikan.com/програма, 2026-10-13) |
| Address, English | 3 Petko Staynov St., Uspeh Sports Hall, 4th floor, Varna | confirmed (source: src/lib/site.ts `dojo.address.en`, 2026-10-13). Note: the Wix EN pages wrote "Petko Staynov" and "SSB Success", the live EN home page writes "Petko Stainov". "Staynov" is the form in code |
| Country | BG | confirmed (source: src/lib/site.ts, 2026-10-13) |
| Postal code | not in any source (none in JSON-LD) | OWNER-CONFIRM (→ Q18) |
| Wix structured address | EMPTY in Wix site properties; the address exists only as page text | confirmed (source: docs/wix-audit/api/site.json, 2026-10-11) |
| What "ССБ" stands for | not spelled out in any source. Code translates it as "Sports Hall" | OWNER-CONFIRM (→ Q22) |
| Geo coordinates | 43.228467, 27.897263 | Source exists: the Wix map widget is centred on these (`maps.google.com/maps?ll=43.228467,27.897263&z=14`, docs/wix-audit/raw/frames/blog__1.html, 2026-10-11). It may be a map centre, not the exact hall door: OWNER-CONFIRM (→ Q22) |
| Maps link used by the site | https://www.google.com/maps/search/?api=1&query=43.228467%2C27.897263 | confirmed (source: src/lib/site.ts `dojo.mapsUrl`, 2026-10-13) |

## 3. Phone and email

| Fact | Value | Status |
|---|---|---|
| Phone | +359 888 005561 (tel:+359888005561). Named in sources as Todor Getov, VI Dan, head instructor | confirmed (source: src/lib/site.ts; docs/wix-audit/api/site.json; live Wix page, 2026-10-13) |
| Public email (decision) | shiseikan.dojo.varna@gmail.com, decided by the owner 2026-10-11 and used in footer, contact card, privacy page and form delivery | confirmed (source: src/lib/site.ts comment "Owner-confirmed primary address (2026-10-11)"; docs/MIGRATION.md §5.1, 2026-10-11) |
| Older email | shiseikan_varna@abv.bg. Still in the body text of the migrated posts "Курс за начинаещи" and "Годишен Летен семинар..." and on Wix `/курс` and `/en/курс` | confirmed as present (source: src/content/posts/курс-за-начинаещи.md; docs/wix-audit/content/kurs.md, 2026-10-11). Whether the abv.bg inbox is still read: OWNER-CONFIRM (→ Q33) |
| Placeholder email on Wix EN home | info@mysite.com (template filler, never real) | confirmed (source: docs/research/design-research.md §1; live https://www.aikidoshiseikan.com/en, 2026-10-13) |
| Viber / WhatsApp | no source | OWNER-CONFIRM (→ Q31) |

Discrepancy (email): the Wix site showed gmail in the shared footer of every page but abv.bg on the `/курс` page and in post bodies (docs/wix-audit/raw/pages-rendered/*, 2026-10-11). The decision of 2026-10-11 resolves the site chrome. The two migrated post bodies still show abv.bg: OWNER-CONFIRM whether to edit them (→ Q33).

## 4. Head instructor (summary, details in people.md)

| Fact | Value | Status |
|---|---|---|
| Name and rank | Тодор Гетов, VI Дан Айкикай (Todor Getov, 6th Dan Aikikai) | confirmed (source: src/lib/site.ts `headInstructor`; seminar post 2026-07-14) |
| Started aikido | 1990 | confirmed (source: seminar post src/content/posts/годишен-летен-семинар-по-айкидо-варна-българия.md, published 2026-07-14) |

## 5. Founding and history anchors

| Fact | Value | Status |
|---|---|---|
| Founding year of the dojo | 1995 (derived) | OWNER-CONFIRM (→ Q43). Derived only from the title "30 години Шисейкан Айкидо Доджо", published 2025-01-25 (src/content/posts/30-години-шисейкан-айкидо-доджо.md). The post body does not say "founded in 1995". Used in code as `foundedYear` and JSON-LD `foundingDate` |
| "над 35 години опит" for Sensei | derived: 1990 to 2026 is 36 years | OWNER-CONFIRM (→ Q44). Wix had the placeholder "над [XX] години" (docs/wix-audit/content/home.md); the new site text was written by the migration team (docs/MIGRATION.md §5.2) |
| Home stat "30 години" | static text in src/content/home.ts | Conflict: if founded 1995, the dojo is in its 31st year in October 2026. Safe wording is "над 30 години". OWNER-CONFIRM (→ Q44) |

Discrepancies on years: three different year anchors exist (1990 personal start, 1995 dojo founding, "над 35 години" teaching). They are consistent only if "teaching since about 1990" is true: Sensei started practising in 1990 but the dojo is dated 1995. Do not write "35 years of the dojo".

## 6. Affiliation

| Fact | Value | Status |
|---|---|---|
| Organisation | Aikido World Alliance (AWA), founded 2005 by Shihan Andrew Sato (7th Dan Aikikai) | confirmed (source: seminar post 2026-07-14; src/lib/site.ts `affiliation`) |
| Link to Aikikai | AWA is described as "one of the few US-based aikido organisations directly connected with the Aikikai Foundation in Tokyo" | confirmed as the post's claim (source: seminar post, 2026-07-14). Proof or certificate: OWNER-CONFIRM (→ Q41) |
| AWA size | "over 50 dojos worldwide" | confirmed as the post's claim (source: seminar post, 2026-07-14) |
| Wix site data | "Aikido World Alliance (AWA), Shihan Andrew Sato 7th Dan; Aikikai Foundation (Hombu Dojo, Tokyo)" | confirmed (source: docs/wix-audit/api/site.json, 2026-10-11) |
| Shiseikan as AWA member | "Шисейкан Дожо (AWA), Варна, част от Aikido World Alliance" | confirmed (source: seminar post, 2026-07-14) |

## 7. Social links

| Channel | URL | Status |
|---|---|---|
| Facebook | https://www.facebook.com/groups/46210916707/ (a Facebook group, not a page) | confirmed (source: src/components/ContactCard.tsx; live Wix home, 2026-10-13). Is the group the official channel: OWNER-CONFIRM (→ Q35) |
| Instagram | https://www.instagram.com/aikidoshiseikan/ | confirmed (source: src/components/ContactCard.tsx; live Wix home, 2026-10-13) |
| YouTube, TikTok, other | none in sources | OWNER-CONFIRM (→ Q35) |
| Google Business Profile | not found in sources | OWNER-CONFIRM (→ Q32) |

## 8. Class times (mirror of src/content/schedule.ts)

`src/content/schedule.ts` is the code source of truth. If it changes, update this table, `classes.md` and the SchedulePage copy in `src/components/pages/SchedulePage.tsx`. The timetable was transcribed from the Wix flyer "Седмична програма" (image `cfcc84_443d54a29abf48ca94bbf5b011bd9ede~mv2.png`) and the same times are shown as text on the live Wix `/програма` page (live check 2026-10-13).

Status for the whole table: confirmed (source: src/content/schedule.ts; https://www.aikidoshiseikan.com/програма, 2026-10-13). Whether the table is still current today: OWNER-CONFIRM (→ Q11).

| Day | Time | Group |
|---|---|---|
| Вторник (Tue) | 07:00 до 08:00 | Възрастни, сутрин |
| Вторник | 19:00 до 20:00 | Малки деца |
| Вторник | 20:00 до 21:00 | Възрастни |
| Сряда (Wed) | 20:00 до 21:00 | Възрастни |
| Четвъртък (Thu) | 07:00 до 08:00 | Възрастни, сутрин |
| Четвъртък | 19:00 до 20:00 | Малки деца |
| Четвъртък | 20:00 до 21:00 | Възрастни |
| Събота (Sat) | 10:00 до 11:00 | Възрастни |
| Неделя (Sun) | 10:00 до 11:00 | Малки деца и възрастни заедно |

- Nine one-hour classes per week. Rest days in code: Monday and Friday. confirmed (source: src/content/schedule.ts `restDays`, 2026-10-13). "Rest day" as a promise to the public: OWNER-CONFIRM (→ Q16).
- Time zone: Europe/Sofia. confirmed (source: src/content/schedule.ts, 2026-10-13).
- JSON-LD note: `openingHoursSpecification` is built from these class slots. These are class times, not office or reception hours. The hall may not be staffed outside classes: OWNER-CONFIRM (→ Q16).
- Superseded: the Wix English `/en/програма` page showed a different, older timetable (Young children 18:00, Big kids 19:00, Adults 20:00, Sunday Big kids 10:00). The migration decided to use the current flyer for both languages (docs/MIGRATION.md §5.4). Do not reuse the old EN times. confirmed (source: docs/wix-audit/content/en__programa.md, 2026-10-11).

## 9. Other published facts reused elsewhere

| Fact | Status |
|---|---|
| "Първа тренировка - безплатно. Ела, виж залата и се запиши." (Wix home) | confirmed (source: docs/wix-audit/content/home.md; live https://www.aikidoshiseikan.com, 2026-10-13). Terms: OWNER-CONFIRM (→ Q1) |
| Sponsors/partners (9 logos on /спонсори) | confirmed (source: docs/wix-audit/content/sponsori.md, 2026-10-11). Permission to show: OWNER-CONFIRM (→ Q42) |
| Time of the last full Wix crawl | 2026-10-11 (source: docs/wix-audit/api/site.json) |
