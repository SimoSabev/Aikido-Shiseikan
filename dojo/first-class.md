# First class: what to expect

Purpose: everything a newcomer asks before the first visit: what to wear and bring, when to arrive, how long it lasts, who meets you, what you do, that you may watch, what happens after. Only what sources confirm is marked confirmed. Every other line is a DRAFT suggestion that the owner must correct. Do not publish DRAFT lines as facts.

Last verified: 2026-10-13

Status format: `confirmed (source: <path>, <date>)`, `DRAFT, OWNER-CONFIRM (→ Qn)`. Paths are relative to the repo root. Bulgarian text uses the formal "вие", short sentences, no dashes.

## 1. The offer

| Text (BG) | Status |
|---|---|
| Първата тренировка е безплатна. | confirmed (source: Wix home docs/wix-audit/content/home.md, 2026-10-11; src/content/home.ts, 2026-10-13). Terms: OWNER-CONFIRM (→ Q1) |
| Не са нужни опит и специална подготовка. | confirmed (source: src/content/posts/курс-за-начинаещи.md, 2024-09-10: "не изисква специални физически способности"; src/components/pages/FreeTrainingPage.tsx, 2026-10-13) |
| Курсът е подходящ за жени и мъже. | confirmed (source: src/content/posts/курс-за-начинаещи.md, 2024-09-10) |

## 2. How you book

| Step (BG) | Status |
|---|---|
| Оставете име, телефон и възраст във формуляра, или се обадете на +359 888 005561. | confirmed (source: src/components/pages/FreeTrainingPage.tsx; src/components/LeadForm.tsx; src/lib/site.ts, 2026-10-13) |
| Ще ви се обадим, за да изберем удобен ден. | confirmed as current site copy (source: src/content/home.ts and FreeTrainingPage.tsx, 2026-10-13). Written by the migration team: OWNER-CONFIRM (→ Q1) |
| Може да изберете час от програмата, той се попълва във формуляра. | confirmed (source: src/components/LeadForm.tsx `?slot=` preselect, 2026-10-13) |
| Ще се свържем с вас до един работен ден. | confirmed as shipped copy (source: src/components/LeadForm.tsx, 2026-10-13). Promise: OWNER-CONFIRM (→ Q34) |

Technical status: until the Resend integration is set up, forms show an error with the phone number (source: docs/MIGRATION.md §6, 2026-10-11). Tell visitors to call until then. confirmed (source: same).

## 3. What to wear

| Text (BG) | Status |
|---|---|
| Спортен екип е достатъчен. Кимоно не е нужно за първата тренировка. | confirmed as current site copy (source: src/content/home.ts step 2; FreeTrainingPage.tsx, 2026-10-13). NOT in Wix. Written by the migration team: OWNER-CONFIRM (→ Q7) |
| Носете удобни дрехи без ципове, метални елементи и твърди копчета, които могат да наранят вас или партньора ви. | DRAFT, OWNER-CONFIRM (→ Q21). Nothing in sources |
| Тренира се бос на татами. Носете чорапи или чехли за преминаване до залата. | DRAFT, OWNER-CONFIRM (→ Q21). Typical aikido practice, not a dojo statement |
| Свалете часовник, гривни, обеци и пръстени. | DRAFT, OWNER-CONFIRM (→ Q30) |
| Дългата коса се връзва. Ноктите на ръцете и краката са подрязани. | DRAFT, OWNER-CONFIRM (→ Q30) |

## 4. What to bring

| Text (BG) | Status |
|---|---|
| Бутилка вода. | DRAFT, OWNER-CONFIRM (→ Q21) |
| Малка кърпа. | DRAFT, OWNER-CONFIRM (→ Q21) |
| За деца: бутилка вода, без бижута, подрязани нокти. | DRAFT, OWNER-CONFIRM (→ Q30). The user brief gave this as the working assumption |
| Документи или медицинска бележка. | no source. Not asked anywhere: OWNER-CONFIRM (→ Q26) |
| Обувки за залата, шкафче, душ, съблекалня. | no source: OWNER-CONFIRM (→ Q21) |

## 5. Arrival and length

| Text (BG) | Status |
|---|---|
| Всяка тренировка е един час (виж програмата). | confirmed (source: src/content/schedule.ts, 2026-10-13) |
| Елате 10 до 15 минути по-рано. | DRAFT, OWNER-CONFIRM (→ Q14). No source gives an arrival time |
| Залата е на ул. „Петко Стайнов“ 3, ССБ „Успех“, ет. 4, Варна. | confirmed (source: src/lib/site.ts, 2026-10-13). How to find it inside the building: see location.md (→ Q18) |

## 6. Who meets you

| Text (BG) | Status |
|---|---|
| Главният инструктор е Сенсей Тодор Гетов. | confirmed (source: src/lib/site.ts, 2026-10-13) |
| Сенсей Гетов или негов асистент ще ви посрещне и ще ви покаже залата. | DRAFT, OWNER-CONFIRM (→ Q9). Who greets newcomers, and whether he leads every class, is not stated |
| Ще бъдете в група с други начинаещи. | DRAFT, OWNER-CONFIRM (→ Q11). Beginners train within regular groups per sources; a separate beginners' hour is not confirmed |

## 7. What you do in the first class

| Text (BG) | Status |
|---|---|
| Започваме с основите: стойка, движение и безопасно падане (укеми). | confirmed as current site copy (source: src/content/home.ts step 3, 2026-10-13). Written by the migration team: OWNER-CONFIRM (→ Q14) |
| В курса ще научите основите на хвърлянията и контрола на ставите. | confirmed (source: src/content/posts/искате-да-се-научите-да-се-защитавате-...-или.md, 2025-09-05) |
| Тренирате в двойки с партньор. | confirmed (source: src/content/posts/ролята-на-партньорствата-в-айкидо.md, 2026-06-23) |
| Няма боксови удари и няма състезание. | confirmed in meaning (source: src/content/home.ts "не акцентува към боя и състезателния принцип", 2026-10-13). Word "удари" is DRAFT: OWNER-CONFIRM (→ Q14) |
| Работите със собственото си темпо. Никой не очаква да знаете нещо предварително. | DRAFT, OWNER-CONFIRM (→ Q14) |

## 8. You can just watch

| Text (BG) | Status |
|---|---|
| Може да дойдете и само да гледате първата тренировка. | DRAFT, OWNER-CONFIRM (→ Q23). The Wix home says "Ела, виж залата и се запиши" (confirmed, docs/wix-audit/content/home.md), which supports visiting to see the hall. It does not say a visitor may watch a class |
| Родителите могат да изчакат в залата или във фоайето. | DRAFT, OWNER-CONFIRM (→ Q23) |

## 9. After the first class

| Text (BG) | Status |
|---|---|
| Ако ви хареса, продължавате в група. | confirmed as current site copy (source: src/content/home.ts step 4, 2026-10-13). OWNER-CONFIRM (→ Q1) |
| След курса за начинаещи може да продължите в редовните занимания. | confirmed (source: src/content/posts/курс-за-начинаещи.md, 2024-09-10) |
| Цената и начинът на плащане ви се съобщават лично. | DRAFT, OWNER-CONFIRM (→ Q2, Q5) |
| Кимоното (ги) се купува по-късно, когато решите да продължите. | DRAFT, OWNER-CONFIRM (→ Q7) |

## 10. Kids

| Text (BG) | Status |
|---|---|
| Детската група тренира във вторник и четвъртък от 19:00 до 20:00. | confirmed (source: src/content/schedule.ts, 2026-10-13) |
| Подходящо за деца от 6 до 12 години. | confirmed for the March 2025 beginners' group (source: src/content/posts/запишете-детето-си-в-група-за-начинаещи-по-айкидо.md, 2025-03-06). Current age range: OWNER-CONFIRM (→ Q12) |
| Дайте на детето бутилка вода. Без бижута. Ноктите да са подрязани. | DRAFT, OWNER-CONFIRM (→ Q30) |
| Родителят може да остане в залата или във фоайето. | DRAFT, OWNER-CONFIRM (→ Q23, Q24) |
| Кой е с децата и каква е подготовката му. | no source: OWNER-CONFIRM (→ Q24, Q9) |

## 11. Quick checklist for page copy

- Use only lines with `confirmed` for public pages.
- A DRAFT line may go live only after its Q number is answered and the status here is changed to confirmed with the date of the owner's answer.
- Step-by-step section on the home page (4 steps) already ships NEW copy from src/content/home.ts. Items 2, 3 and 4 of that copy are the lines marked OWNER-CONFIRM above.
