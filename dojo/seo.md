# SEO: keywords, immutable rules, JSON-LD facts

Purpose: protect the rankings the Wix site already has during and after the move to Next.js, define the local-search keywords the copy should serve, and show where each structured-data fact comes from. The immutable section is a contract: do not change it without the lead's decision and a re-run of the URL check.

Last verified: 2026-10-13

Status format: `confirmed (source: <path>, <date>)` or `OWNER-CONFIRM (→ Qn)`. Paths are relative to the repo root. Exception to the "no dashes" rule: the quoted meta titles and descriptions in §2 are verbatim from `src/content/pages.ts`, including any dashes.

## 1. Target local keywords (targets, not measured volumes)

No search-volume or ranking data exists in any source. The list below is a copy brief taken from the brief and from `docs/research/design-research.md` §3 (Local SEO). Status: DRAFT targets, no measurement.

| Keyword (BG) | Intent | Where it fits |
|---|---|---|
| айкидо Варна | main local | home H1/lead, `/програма`, `/новини` (Wix meta already used "айкидо варна", docs/wix-audit/content/novini.md) |
| тренировки по айкидо Варна | main local | home, `/програма` |
| айкидо за начинаещи Варна | beginners | `/курс`, `/free-training` |
| курс по айкидо Варна | beginners | `/курс` |
| безплатна тренировка айкидо Варна | trial | `/free-training` |
| айкидо за деца Варна | kids | `/програма` kids block, home door |
| бойни изкуства за деца Варна | kids | kids block, FAQ |
| тренировки за възрастни Варна | adults | `/програма` adults block |
| самозащита Варна / курс по самозащита Варна | self-defence | `/курс`, FAQ (use the dojo's own wording only, see faq.md §5.4) |
| бойни изкуства Варна | broad | home meta (already in Wix title, see §2) |
| Шисейкан Айкидо Доджо / Aikidoshiseikan | brand | all pages |
| aikido Varna, aikido classes Varna Bulgaria | EN | `/en` pages |
| aikido seminar Varna, Aikido World Alliance Bulgaria | seminars | `/webinar-registration`, 2026 post |

Rules: put the keyword in natural Bulgarian, not stuffed. Do not claim "най-добър", "единствен" or "лидер". Do not add prices to meta text (no price is confirmed, see offer-and-pricing.md).

## 2. IMMUTABLE rules (do not change)

### 2.1 URLs and slugs

The 45 live Wix URLs (29 BG, 16 EN) stay 1:1, with the same Cyrillic slugs, BG at the root, EN under `/en`. Source: docs/MIGRATION.md §2, docs/wix-audit/url-inventory.md, src/content/pages.ts (2026-10-13). Do not rename, add trailing slashes or transliterate. `trailingSlash: false` (source: next.config.ts, 2026-10-13).

Pages (path, BG and EN where both exist): `/`, `/програма`, `/курс`, `/free-training`, `/новини`, `/новини/categories/seminari` (BG only), `/webinar-registration`, `/спонсори`, `/членове`, `/event-list`, `/events-page` (noindex), `/privacy-policy` (new page). Posts: `/post/<slug>`, nine, BG only, slugs are the Cyrillic slugs of the files in `src/content/posts/`.

### 2.2 Meta titles and descriptions (verbatim from src/content/pages.ts)

`src/content/pages.ts` is the single source. Titles are fixed. Descriptions are fixed. The column "vs Wix" records the migration fact so nobody "restores" text by mistake.

| Path | Locale | Title | Description | vs Wix (docs/wix-audit/pages.json, 2026-10-11) |
|---|---|---|---|---|
| `/` | bg | Шисейкан Айкидо Доджо \| Varna | Тренировки по бойни изкуства във Варна с Aikidoshiseikan – развийте увереност и дисциплина. | same as Wix |
| `/` | en | Shiseikan Aikido Dojo \| Varna | Aikido classes in Varna for beginners, children and adults. Build confidence and discipline — your first class is free. | changed (Wix EN reused the BG title and text) |
| `/програма` | bg | Програма \| Aikidoshiseikan | Седмична програма на Шисейкан Айкидо Доджо, Варна: тренировки за малки деца и възрастни — вторник, сряда, четвъртък, събота и неделя. | title same; description new (Wix empty) |
| `/програма` | en | Schedule \| Aikidoshiseikan | Weekly class schedule at Shiseikan Aikido Dojo, Varna: children's and adults' classes on Tuesday, Wednesday, Thursday, Saturday and Sunday. | changed / new |
| `/курс` | bg | Начинаещи курс \| Aikidoshiseikan | Курс по айкидо за начинаещи във Варна — без опит и специална подготовка. Попълнете формуляра и ще се свържем с вас. | title same; description new |
| `/курс` | en | Beginners course \| Aikidoshiseikan | Aikido beginners course in Varna — no experience or special fitness needed. Fill in the form and we will get back to you. | changed / new |
| `/free-training` | bg | Безплатна тренировка \| Aikidoshiseikan | Запишете се за безплатна първа тренировка по айкидо в Шисейкан Айкидо Доджо, Варна. | title same; description new |
| `/free-training` | en | Free class \| Aikidoshiseikan | Book your free first aikido class at Shiseikan Aikido Dojo in Varna. | changed / new |
| `/новини` | bg | Айкидо Варна Новини и Курсове \| Aikidoshiseikan | Новини, курсове и семинари на Шисейкан Айкидо Доджо във Варна — айкидо за всички възрасти, координация и вътрешен баланс. | title same; description DIFFERS (Wix had an English text "Discover айкидо варна for all ages...") |
| `/новини` | en | News \| Aikidoshiseikan | News, courses and seminars from Shiseikan Aikido Dojo in Varna. | changed |
| `/новини/categories/seminari` | bg | Семинари \| Aikidoshiseikan | Семинари по айкидо, организирани и посетени от Шисейкан Айкидо Доджо, Варна. | title differs (Wix: "Семинари"); description new |
| `/webinar-registration` | bg | Летен Айкидо Семинар във Варна \| Бойни изкуства за самозащита в Шисейкан Дожо | Присъединете се към нашия летен семинар в Шисейкан Дожо, Варна, и усъвършенствайте своите бойни изкуства за самозащита с най-добрите инструктори. | same as Wix |
| `/webinar-registration` | en | Aikido Summer Seminar in Varna \| Shiseikan Dojo | Join our summer aikido seminar at Shiseikan Dojo, Varna, and train with world-class instructors from the Aikido World Alliance. | changed (Wix EN reused BG) |
| `/спонсори` | bg | Партньори \| Aikidoshiseikan | Партньорите и спонсорите, които подкрепят Шисейкан Айкидо Доджо и нашите семинари. | title same; description new |
| `/спонсори` | en | Partners \| Aikidoshiseikan | The partners and sponsors who support Shiseikan Aikido Dojo and our seminars. | changed |
| `/членове` | bg | Членове \| Aikidoshiseikan | Зона за членове на Шисейкан Айкидо Доджо. | title same; description new |
| `/членове` | en | Members \| Aikidoshiseikan | Members area of Shiseikan Aikido Dojo. | changed |
| `/event-list` | bg | Събития \| Aikidoshiseikan | Предстоящи събития и семинари на Шисейкан Айкидо Доджо. | title differs (Wix: "Events \| Aikidoshiseikan") |
| `/event-list` | en | Events \| Aikidoshiseikan | Upcoming events and seminars at Shiseikan Aikido Dojo. | title same as Wix |
| `/events-page` (noindex) | bg | Събития \| Aikidoshiseikan | Предстоящи събития и семинари на Шисейкан Айкидо Доджо. | title differs (Wix: "Events Page \| Aikidoshiseikan") |
| `/events-page` (noindex) | en | Events Page \| Aikidoshiseikan | Upcoming events and seminars at Shiseikan Aikido Dojo. | title same as Wix |
| `/privacy-policy` | bg | Политика за поверителност \| Aikidoshiseikan | Как Шисейкан Айкидо Доджо обработва личните данни, изпратени чрез формулярите на сайта. | new page (Wix 404) |
| `/privacy-policy` | en | Privacy policy \| Aikidoshiseikan | How Shiseikan Aikido Dojo handles personal data sent through the website forms. | new page |

All rows: confirmed (source: src/content/pages.ts, 2026-10-13; Wix values from docs/wix-audit/pages.json, 2026-10-11).

Finding for the lead: the brief says Wix titles and descriptions are kept verbatim. That holds only where the table says "same as Wix". The BG `/новини` description, the BG category title, the BG `/event-list` and `/events-page` titles and all EN titles already differ from Wix. These differences are in the shipped file and are now part of the contract. Post pages are titled `<post title> | Aikidoshiseikan` with a 158-character summary (source: src/lib/routes.ts, 2026-10-13), while Wix post titles had no suffix (e.g. "Курс за начинаещи", docs/wix-audit/pages.json). Decide once whether post titles are part of the contract.

### 2.3 Canonical form

`https://www.aikidoshiseikan.com/<percent-encoded path>`, no trailing slash. Home is `https://www.aikidoshiseikan.com`. EN: `https://www.aikidoshiseikan.com/en/<path>`. confirmed (source: src/lib/seo.ts `canonical()`; docs/MIGRATION.md §2, 2026-10-13). Sitemap: `/sitemap.xml`, excludes noindex pages, includes posts (source: src/app/sitemap.ts). Robots: `Allow: /`, `Disallow: /api/` (source: src/app/robots.ts).

### 2.4 hreflang

`bg-BG`, `en-US` and `x-default` (which points to the BG URL), only where both locales exist. BG-only pages (category, posts) get `bg-BG` and `x-default` only. confirmed (source: src/lib/seo.ts, src/app/sitemap.ts, 2026-10-13). `<html lang>` is `bg` and `en` per layout (source: src/app/(bg)/layout.tsx).

### 2.5 Redirects (permanent)

Table in `src/content/redirects.ts`: five Wix slug renames (`/lead-collection`, `/members`, `/blog`, `/programs-1`, `/contact-3`) and their `/en` mirrors; Wix 404s (`/about`, `/contact`); `/en/post/*` to `/post/*`; `/en/новини/categories/*`; app shells and duplicates (`/home`, `/events`, `/event-details/*`, `/profile/*`, `/thank-you-page`, `/search-results`, `/bg/*`). The code sets `permanent: true`, which Next.js sends as HTTP 308 (the docs and comments say "301"; both are permanent). confirmed (source: src/content/redirects.ts; next.config.ts; docs/MIGRATION.md §3, 2026-10-13). Wix 301 settings: docs/wix-audit/api/site.json.

### 2.6 Verification gate

Run `node scripts/verify-urls.mjs <baseUrl>` before and after any route, slug, metadata or redirect change, and right after the DNS switch. It must print `97/97 OK against <baseUrl>`. confirmed as the last recorded result: 97/97 on the local build (source: docs/MIGRATION.md §3, 2026-10-11). Not re-run for this file (read-only task). Search verification: Google and Bing site-verification tags are carried in both root layouts and must stay (source: src/app/(bg)/layout.tsx, 2026-10-13).

## 3. JSON-LD: facts and the file each comes from

JSON-LD is built in `src/components/JsonLd.tsx`. The dojo entity (`@type` `SportsActivityLocation` and `SportsClub`, `@id` `https://www.aikidoshiseikan.com/#dojo`) is emitted on the home page and on `/програма`. Other pages emit only `WebPage`; posts emit `BlogPosting` plus `BreadcrumbList`.

| JSON-LD property | Value | Comes from | Status |
|---|---|---|---|
| `name` | Шисейкан Айкидо Доджо (BG) or Shiseikan Aikido Dojo (EN) | src/lib/site.ts `dojo.name`, `dojo.nameEn` | confirmed |
| `alternateName` | Shiseikan Aikido Dojo, Aikidoshiseikan | src/lib/site.ts | confirmed |
| `url` | https://www.aikidoshiseikan.com | src/lib/site.ts `SITE_URL` | confirmed |
| `logo` | /media/brand/logo.png | src/components/JsonLd.tsx (file in public/media/brand) | confirmed (file exists, brand file owned by the brand doc) |
| `image` | /media/photos/hero-throw-bw-1.jpg | src/components/JsonLd.tsx | confirmed (see dojo/photos.md for photo status) |
| `telephone` | +359 888 005561 | src/lib/site.ts `dojo.phone` | confirmed |
| `email` | shiseikan.dojo.varna@gmail.com | src/lib/site.ts `dojo.email` | confirmed (owner decision 2026-10-11) |
| `address` | ул. „Петко Стайнов“ 3, ССБ „Успех“, ет. 4; Варна; BG | src/lib/site.ts `dojo.address` | confirmed. No postal code (→ Q18) |
| `geo` | 43.228467, 27.897263 | src/lib/site.ts `dojo.geo` | OWNER-CONFIRM pin (→ Q22) |
| `hasMap` | Google Maps search link | src/lib/site.ts `dojo.mapsUrl` | same |
| `sport` | Aikido | src/components/JsonLd.tsx | confirmed |
| `foundingDate` | "1995" | src/lib/site.ts `dojo.foundedYear` | OWNER-CONFIRM (→ Q43). Remove the property if the owner does not confirm |
| `memberOf` | Aikido World Alliance (AWA) | src/lib/site.ts `dojo.affiliation` | confirmed |
| `founder` | Тодор Гетов / Todor Getov | src/lib/site.ts `headInstructor`; seminar post | confirmed (seminar post says "основател") |
| `sameAs` | Facebook group, Instagram | src/components/ContactCard.tsx `socialLinks` | confirmed; official status (→ Q35) |
| `openingHoursSpecification` | one entry per class slot (day, start, end) | src/content/schedule.ts | confirmed as class times. They are not reception hours (→ Q11, Q16) |
| `priceRange`, `aggregateRating`, `review` | not output | n/a | correct: no prices (→ Q2) and no reviews (→ Q37) exist. Do not add |
| Post `datePublished`, `dateModified`, `headline` | frontmatter of each post | src/content/posts/*.md | confirmed |

If any source value changes, change it in `src/lib/site.ts` or `src/content/schedule.ts` once. JSON-LD, footer and contact card then follow. Name, address and phone must also match the Google Business Profile exactly (source: docs/MIGRATION.md §6). The profile itself is not confirmed to exist (→ Q32).

`FAQPage` is emitted on `/free-training` (BG and EN) from `src/content/faq.ts`, the same confirmed answers that are visible on the page (added in P5c; Google shows few FAQ rich results now, so this is for machines and assistants, not a ranking promise). Not present, may be added later after owner answers: `Event` for the annual summer camp (needs next dates and fee, → Q17), `Person` for the instructor.

## 4. What may change

| Item | Rule |
|---|---|
| H1 text of any page | May change (copy work). Keep one H1 per page. Keep the page's primary keyword from §1 in it where natural |
| openGraph images | May only be added or improved. Default is `/media/brand/og.jpg` (source: src/lib/seo.ts). Per-page images are optional |
| Body copy, FAQ, new sections | May change under the copy rules and the never-invent rule |
| Alt text of photos (BG) | May change. Describe what is visible |
| Internal links and anchors | May be added. Do not remove links to the nine Wix-era post URLs |
| URLs, slugs, titles, descriptions, canonical, hreflang, redirects, sitemap, robots | IMMUTABLE (§2). Any change needs the lead and a `verify-urls` run |
| JSON-LD values | Change only at the source files in §3, never inline |

## 5. Pre-flight before a release

1. `node scripts/verify-urls.mjs <base>` shows `97/97 OK`.
2. Page titles and descriptions equal the table in §2.2.
3. Canonical and hreflang are unchanged on a spot check of `/`, `/програма`, one post and one `/en` page.
4. JSON-LD on `/` and `/програма` validates, and `foundingDate` is either confirmed or removed.
5. Search Console: resubmit `/sitemap.xml` after DNS (source: docs/MIGRATION.md §6).


## Google Business Profile checklist (owner task, document only)

Status: DRAFT checklist. Nothing here has been done; the profile is the owner's.

1. Name, address, phone exactly as in the site footer and JSON-LD (`dojo/facts.md`): same spelling, same street format, same phone with +359.
2. Primary category: Aikido school (or the closest available Martial arts school); secondary: Self-defense school, Sports club (only if true).
3. Website link: `https://www.aikidoshiseikan.com/`; appointment/booking link: `https://www.aikidoshiseikan.com/free-training`.
4. Opening hours = class hours from `src/content/schedule.ts` (Tuesday, Wednesday, Thursday, Saturday, Sunday); add "special hours" for holidays once Q15 is answered.
5. Photos: upload real photos only (the USE list in `dojo/photos.md`): hall, kids class (wide shots), adults, entrance when it exists (Q18). No AI images.
6. Services/products: "Безплатна първа тренировка", "Тренировки за деца", "Тренировки за възрастни", "Курс за начинаещи". No prices until Q2 to Q6 are answered.
7. Posts: one short post per seminar or course start (from `/новини`).
8. Reviews: ask satisfied parents and adults for a review with the profile's review link (with consent); reply to every review. Never buy or fake reviews.
9. Messaging and Q&A: answer the common questions from `dojo/faq.md`.
10. After the DNS switch: update the website link on the profile, check the NAP again.

## Local content plan (topics only, no facts)

Topics for `/новини` posts that support the target keywords: "Как протича първата тренировка по айкидо", "Айкидо за деца: какво да очаквате като родител", "Подходящо ли е айкидото за възрастни начинаещи", "Какво е айкидо и защо няма състезания", "Облекло и етикет в доджото", "Какво е семинар по айкидо и кой е Шихан Сато". Each post uses only confirmed facts (`dojo/`), real photos, and links to `/free-training` and `/програма`.
