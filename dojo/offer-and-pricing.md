# Offer and pricing

Purpose: what the dojo actually promises today (the free first class), and every money fact. No current price exists in any source. The only price ever published is a 2024 course price, kept here as a past fact. Everything about prices, discounts and payment is OWNER-CONFIRM until the owner answers. Copy must not show an amount, a discount or a payment method until then.

Last verified: 2026-10-13

Status format: `confirmed (source: <path>, <date>)` or `OWNER-CONFIRM (→ Qn)`. Paths are relative to the repo root.

## 1. The free first class: what exactly is promised

| Promise | Where it appears | Status |
|---|---|---|
| "Първа тренировка - безплатно. Ела, виж залата и се запиши." | Wix home page, original wording | confirmed (source: docs/wix-audit/content/home.md, 2026-10-11; live https://www.aikidoshiseikan.com, 2026-10-13) |
| "Първата тренировка е безплатна. Ако ви хареса, продължавате в група." | New site, home page step 4 | confirmed as current site copy (source: src/content/home.ts, 2026-10-13). Written by the migration team ("NEW"): OWNER-CONFIRM (→ Q1) |
| "Първата тренировка е безплатна. Елате, вижте залата и решете спокойно." | New site, final CTA | confirmed as current site copy (source: src/content/home.ts, 2026-10-13) |
| Page `/free-training`: "Първата тренировка е безплатна", "Без опит и без специална подготовка", "За малки деца и възрастни", "Ще ви се обадим, за да изберем удобен ден" | New site | confirmed as current site copy (source: src/components/pages/FreeTrainingPage.tsx, 2026-10-13). Points were written by the migration team: OWNER-CONFIRM (→ Q1) |
| Meta description (BG): "Запишете се за безплатна първа тренировка по айкидо в Шисейкан Айкидо Доджо, Варна." EN home description: "... your first class is free." | New site meta | confirmed as shipped copy (source: src/content/pages.ts, 2026-10-13). Immutable SEO text, see seo.md |
| Button label: "Запиши се безплатно" (EN "Book your free class") | New site | confirmed as current site copy (source: src/lib/i18n.ts, 2026-10-13) |

What is NOT stated anywhere and must not be promised until answered (→ Q1):

- Whether it is one free class per person or per family, and whether a child plus a parent each get one.
- Whether it applies to every group (kids, morning adults, evening adults, the Sunday mixed class) or only some.
- Whether booking is required. The site asks the visitor to sign up first, and says the dojo "will call to pick a day".
- Whether the free class is a "trial class in a regular group" or a special beginners' session.
- Any condition (age limit, no-show rule, deposit).
- The response promise on the form: "Ще се свържем с вас до един работен ден" (source: src/components/LeadForm.tsx, 2026-10-13). New copy: OWNER-CONFIRM (→ Q34).

Conservative default used now: the first class is free for the person who signs up, in the group they choose after a phone call. Nothing else is promised.

## 2. Prices

| Item | Value | Status |
|---|---|---|
| Monthly or per-class price, adults | none in any source | OWNER-CONFIRM (→ Q2) |
| Price, kids | none | OWNER-CONFIRM (→ Q3) |
| Morning class price (07:00) | none | OWNER-CONFIRM (→ Q2) |
| Sunday mixed class price | none | OWNER-CONFIRM (→ Q3) |
| Registration, insurance or club-card fee | none | OWNER-CONFIRM (→ Q5) |
| Price range for JSON-LD `priceRange` | not set in code (correct) | OWNER-CONFIRM (→ Q2). Do not add `priceRange` until prices exist |
| Beginners' course price, 2024 edition | "Общо 20 занимания - 130лв." (20 classes, 130 лв, over 16 years, Sat 28.09.2024 start) | PAST FACT, confirmed as a 2024 announcement (source: src/content/posts/курс-за-начинаещи.md, published 2024-09-10). Price today: OWNER-CONFIRM (→ Q6) |
| Summer seminar fee 2026 | "Такса за участие: 100 €" (5 to 7 June 2026, per the post) | confirmed for 2026 only (source: src/content/posts/годишен-летен-семинар-по-айкидо-варна-българия.md, published 2026-07-14). Next year's fee: OWNER-CONFIRM (→ Q17) |
| Other seminar fees, travel (Greece) | none | OWNER-CONFIRM (→ Q17) |
| Gi (kimono) cost, where to buy | none | OWNER-CONFIRM (→ Q7) |
| Belt or kyu exam fee | none | OWNER-CONFIRM (→ Q7, Q29) |

Currency note: the Wix site currency setting was BGN (source: docs/wix-audit/api/site.json, 2026-10-11) and the 2024 price is in лв, while the 2026 seminar fee is in EUR. Bulgaria's currency is the euro from 2026-01-01 (general knowledge, not a dojo source). Which currency and whether both are shown: OWNER-CONFIRM (→ Q5). Do not convert 130 лв to euro on the site without the owner's own number.

Site wording in code today: "Информация за тренировки, семинари и такси получавате директно от главния инструктор." Status: confirmed as current site copy (source: src/components/pages/MembersPage.tsx, 2026-10-13). This tells visitors fees are given by the head instructor in person or by phone. It is the right default.

## 3. Discounts

| Item | Status |
|---|---|
| Family or sibling discount | OWNER-CONFIRM (→ Q4) |
| Student, pensioner or unemployed discount | OWNER-CONFIRM (→ Q4) |
| Pay-for-several-months discount | OWNER-CONFIRM (→ Q4) |
| Second-class or "bring a friend" offers | OWNER-CONFIRM (→ Q4) |
| Seminar discounts for members | OWNER-CONFIRM (→ Q17) |

The Wix site had Wix Invoices and Wix Forms and Payments installed, but no events, forms, products or payment data exist in the audit (source: docs/wix-audit/api/site.json, 2026-10-11). This is not evidence of any paid online option.

## 4. Payment

| Item | Status |
|---|---|
| Cash, card, bank transfer | OWNER-CONFIRM (→ Q5) |
| Monthly payment day, pay per class or per month | OWNER-CONFIRM (→ Q5) |
| Invoice or receipt on request | OWNER-CONFIRM (→ Q5) |
| Refund or freeze when a member is away or injured | OWNER-CONFIRM (→ Q25) |
| Online payment on the new site | none built. The site has forms only (source: src/components/LeadForm.tsx, 2026-10-13) |

## 5. Rules for copy until the owner answers

1. Never write an amount, a percentage or "на достъпна цена".
2. Use: "Цените ви съобщаваме по телефон или при първото посещение." (DRAFT, OWNER-CONFIRM, → Q2).
3. Do not call the course "евтин", "изгоден" or similar.
4. The 130 лв figure may appear only in an archived post with its 2024 date. It must not appear on `/курс` or in the FAQ.
