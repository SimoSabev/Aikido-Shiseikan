# Sources

Purpose: every source read for the dojo knowledge base, with its date and the dojo/ files that used it. Paths are relative to the repo root `C:\Users\User\Desktop\Shiseikan-New`. "Date" is the date stamped in or on the source, or the date it was read when the source is live. All reading was read-only. Nothing was logged into, posted or changed.

Last verified: 2026-10-13

Trust order when sources disagree: owner's chat answer, then the dojo's own Wix content, then the dojo's migrated posts, then code written by the migration team (marked NEW in code), then research notes. Code comments saying "NEW" mean unreviewed copy.

## 1. Code and content in the repo

| Source | Date | Used in |
|---|---|---|
| src/lib/site.ts | read 2026-10-13 (email owner-confirmed 2026-10-11) | facts, people, location, seo, faq |
| src/content/schedule.ts | read 2026-10-13 | facts, classes, faq, seo, policies |
| src/content/home.ts | read 2026-10-13 (BG copied from Wix, "NEW" blocks written by the migration team) | classes, offer-and-pricing, first-class, faq, facts, people |
| src/content/pages.ts | read 2026-10-13 | seo |
| src/content/redirects.ts | read 2026-10-13 | seo |
| src/lib/seo.ts | read 2026-10-13 | seo |
| src/lib/routes.ts | read 2026-10-13 | seo |
| src/lib/i18n.ts | read 2026-10-13 | classes, offer-and-pricing |
| src/lib/lead-delivery.ts | read 2026-10-13 | policies |
| src/components/JsonLd.tsx | read 2026-10-13 | seo, facts |
| src/components/Footer.tsx | read 2026-10-13 | facts, location |
| src/components/ContactCard.tsx | read 2026-10-13 | facts, seo, location |
| src/components/LeadForm.tsx | read 2026-10-13 | offer-and-pricing, first-class, policies |
| src/components/pages/CoursePage.tsx | read 2026-10-13 | classes, faq |
| src/components/pages/FreeTrainingPage.tsx | read 2026-10-13 | offer-and-pricing, first-class, faq |
| src/components/pages/SchedulePage.tsx | read 2026-10-13 | classes, facts |
| src/components/pages/SeminarsPage.tsx | read 2026-10-13 | history, people |
| src/components/pages/MembersPage.tsx | read 2026-10-13 | offer-and-pricing |
| src/components/pages/PrivacyPage.tsx | read 2026-10-13 (text dated "октомври 2026") | policies |
| src/app/robots.ts, src/app/sitemap.ts, src/app/(bg)/layout.tsx | read 2026-10-13 | seo, policies |
| next.config.ts, scripts/verify-urls.mjs | read 2026-10-13 | seo |

## 2. Migrated blog posts (src/content/posts/, nine files)

| Post file | Published | Used in |
|---|---|---|
| курс-за-начинаещи.md | 2024-09-10 | classes, offer-and-pricing, history, faq, first-class |
| нова-група-за-начинаещи.md | 2024-10-24 | classes, history |
| семинар-в-гърция-7-10-11-2024-г.md | 2024-11-17 (updated 2025-03-06) | history, people |
| 30-години-шисейкан-айкидо-доджо.md | 2025-01-25 | facts, history, people |
| запишете-детето-си-в-група-за-начинаещи-по-айкидо.md | 2025-03-06 | classes, history, first-class, faq |
| искате-да-се-научите-да-се-защитавате-имате-нужда-от-хоби-което-да-ви-поддържа-в-здрава-форма-или.md | 2025-09-05 | classes, history, faq, first-class |
| нов-курс-за-начинаещи-малки-и-големи.md | 2025-10-12 | classes, history, people |
| ролята-на-партньорствата-в-айкидо.md | 2026-06-23 | classes, first-class, faq, history |
| годишен-летен-семинар-по-айкидо-варна-българия.md | 2026-07-14 (camp held 2026-06-05 to 07) | facts, people, history, offer-and-pricing, classes |

## 3. Docs and the Wix audit (crawled 2026-10-11)

| Source | Date | Used in |
|---|---|---|
| docs/MIGRATION.md | 2026-10-11 | facts, seo, policies, offer-and-pricing |
| docs/wix-audit/api/site.json (Wix REST export) | 2026-10-11 | facts, people, seo, offer-and-pricing |
| docs/wix-audit/api/blog.json | 2026-10-11 | history, sources |
| docs/wix-audit/pages.json and url-inventory.md | 2026-10-11 | seo |
| docs/wix-audit/content/home.md, en.md | 2026-10-11 | facts, offer-and-pricing, first-class, faq |
| docs/wix-audit/content/kurs.md, en__kurs.md | 2026-10-11 | facts, location |
| docs/wix-audit/content/programa.md, en__programa.md | 2026-10-11 | facts, classes |
| docs/wix-audit/content/free-training.md | 2026-10-11 | offer-and-pricing |
| docs/wix-audit/content/webinar-registration.md, en__webinar-registration.md | 2026-10-11 | history |
| docs/wix-audit/content/sponsori.md, chlenove.md, novini.md, event-list.md, profile__getov_t__profile.md | 2026-10-11 | facts, people, history |
| docs/wix-audit/raw/frames/blog__1.html (map widget coordinates) | 2026-10-11 | facts, location |
| docs/wix-audit/raw/pages-rendered/*.html (email occurrences) | 2026-10-11 | facts |
| docs/research/design-research.md | 2026-10-11 | seo, first-class (patterns only, no facts about the dojo beyond those in the Wix audit) |

## 4. Live public site (WebFetch, read-only)

| URL | Date | What it confirmed | Used in |
|---|---|---|---|
| https://www.aikidoshiseikan.com | 2026-10-13 | address, phone, gmail address in the footer, "Първа тренировка - безплатно", Instagram and Facebook group links, no schedule on the home page, "[XX]" still in the bio | facts, offer-and-pricing |
| https://www.aikidoshiseikan.com/програма | 2026-10-13 | same timetable as src/content/schedule.ts | facts, classes |
| https://www.aikidoshiseikan.com/en | 2026-10-13 | placeholder email info@mysite.com, "[XX]" in the bio, no phone | facts |

Not read: Wix site context tool (skipped, not needed), Google Business Profile, social media posts, any login area.

## 5. Findings about sources

- The live Wix site shows the gmail address in the footer, but `/курс` and the posts still show shiseikan_varna@abv.bg (2026-10-11 crawl).
- The EN timetable on the old Wix site contradicts the BG one. The new site uses the BG flyer for both languages.
- No source states a founding year, a price, a rank certificate, a postal code, an entrance description, parking, transport, an age range for the current groups, reviews or member counts.
