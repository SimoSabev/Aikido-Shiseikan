# Classes: groups, ages, times, what a class looks like

Purpose: what each group is, who it is for, when it trains, and what the beginners' course is. The timetable here mirrors `src/content/schedule.ts`, which stays the code source of truth. If the two disagree, the code wins until the owner answers Q11, and this file must be fixed the same day.

Last verified: 2026-10-13

Status format: `confirmed (source: <path>, <date>)` or `OWNER-CONFIRM (→ Qn)`. Paths are relative to the repo root.

## 1. Timetable (mirror of src/content/schedule.ts)

Status of the table: confirmed (source: src/content/schedule.ts; live https://www.aikidoshiseikan.com/програма, 2026-10-13). Still current today: OWNER-CONFIRM (→ Q11).

| Day | Time | Group (BG label in code) | Kind in code |
|---|---|---|---|
| Вторник | 07:00 до 08:00 | Възрастни, сутрин | `adults`, `morning: true` |
| Вторник | 19:00 до 20:00 | Деца | `kids` |
| Вторник | 20:00 до 21:00 | Възрастни | `adults` |
| Сряда | 20:00 до 21:00 | Възрастни | `adults` |
| Четвъртък | 07:00 до 08:00 | Възрастни, сутрин | `adults`, `morning: true` |
| Четвъртък | 19:00 до 20:00 | Деца | `kids` |
| Четвъртък | 20:00 до 21:00 | Възрастни | `adults` |
| Събота | 10:00 до 11:00 | Възрастни | `adults` |
| Неделя | 10:00 до 11:00 | Смесена (деца и възрастни заедно) | `mixed` |

Each class lasts one hour per the timetable. confirmed (source: src/content/schedule.ts, 2026-10-13). Whether people should arrive earlier, or the hour includes warm-up and tidying: OWNER-CONFIRM (→ Q14).

Home page stat "9 тренировки седмично" equals the nine rows above. confirmed (source: src/content/home.ts and src/content/schedule.ts, 2026-10-13).

Superseded timetable: the old Wix EN page listed "Young children 18:00", "Big kids 19:00" and "Sunday Big kids". It is not valid. See facts.md §8.

## 2. The four groups

### 2.1 Деца (kids)

Naming: the owner decided on 2026-10-14 that the kinds are only деца, възрастни (with the morning class as its own colour) and смесена. The Wix flyer label "Малки деца" is no longer used on the site. confirmed (source: owner, docs/redesign-v3-prompt.md, 2026-10-14).

- Времена: вторник и четвъртък, от 19:00 до 20:00. Status: confirmed (source: src/content/schedule.ts; src/components/pages/SchedulePage.tsx, 2026-10-13).
- Aim in the dojo's words: "Координация, дисциплина и самообладание в игрива, безопасна среда." Status: confirmed as site copy (source: src/content/home.ts, 2026-10-13). Wording was authored by the migration team: OWNER-CONFIRM (→ Q24 for the "безопасна" claim).
- Age: the post of 2025-03-06 says a beginners' group is "специално създадена за деца на възраст между 6 и 12 години". Status: confirmed for that group in March 2025 (source: src/content/posts/запишете-детето-си-в-група-за-начинаещи-по-айкидо.md). The timetable label "Малки деца" gives no age. Minimum age, whether 6 to 12 still applies, and whether teenagers have a place: OWNER-CONFIRM (→ Q12).
- What kids gain, from the same post: "дисциплина, екипна работа и самообладание", new friends, "активна и забавна среда". Status: confirmed (source: same post, 2025-03-06).
- Kids' prices: OWNER-CONFIRM (→ Q3).

### 2.2 Възрастни, сутрин (morning adults)

- Времена: вторник и четвъртък, от 07:00 до 08:00. Status: confirmed (source: src/content/schedule.ts, 2026-10-13).
- Site hint: "преди работа, 7:00". Status: confirmed as site copy (source: src/lib/i18n.ts, 2026-10-13).
- In Oct 2024 this slot was advertised as a new beginners' group: "Нова група за начинаещи. Вторник и четвъртък от 7:00." Status: confirmed as a past announcement (source: src/content/posts/нова-група-за-начинаещи.md, 2024-10-24). Whether the morning class is still beginner-friendly: OWNER-CONFIRM (→ Q11).

### 2.3 Възрастни, вечер и събота (adults)

- Времена: вторник, сряда и четвъртък, от 20:00 до 21:00. Събота, от 10:00 до 11:00. Status: confirmed (source: src/content/schedule.ts, 2026-10-13).
- Site copy: "Сутрешни, вечерни и уикенд тренировки за поддържане на форма и техника." Status: confirmed as site copy (source: src/content/home.ts, 2026-10-13).
- Minimum age for the adult group: the 2024 beginners' course was for "над 16 год." Status: confirmed for the 2024 course only (source: src/content/posts/курс-за-начинаещи.md, 2024-09-10). Current rule: OWNER-CONFIRM (→ Q12).
- Upper age limit: no source states one. Do not write that there is none. OWNER-CONFIRM (→ Q12).

### 2.4 Смесена (mixed, Sunday)

Naming: "смесена" (EN "Mixed class"), the Sunday class where children and adults train together. The old label "семейно / family" is wrong and was removed everywhere. confirmed (source: owner, docs/redesign-v3-prompt.md, 2026-10-14).

- Времена: неделя, от 10:00 до 11:00. Status: confirmed (source: src/content/schedule.ts, 2026-10-13).
- Site copy (v3): "В неделя от 10:00 децата и възрастните тренират заедно." Earlier wording: "В неделя от 10:00 малките деца тренират заедно с възрастните." Status: confirmed (source: src/components/pages/SchedulePage.tsx; live Wix /програма "Малки деца и Възрастни - 10:00 до 11:00", 2026-10-13).
- What this means in practice (parents training with kids, or kids and adults on the same mat): not stated. OWNER-CONFIRM (→ Q13).

## 3. What a class looks like

Sourced facts (what the dojo says in its own copy):

- Aikido was created by O'Sensei Morihei Ueshiba in the early 20th century. Status: confirmed (source: src/content/posts/курс-за-начинаещи.md, 2024-09-10).
- Techniques: holds and throws, with bare hands and with weapons. Status: confirmed (source: same post).
- The beginners' course covers "основите на хвърлянията и контрол на ставите", "техники за избягване на атаки" and the philosophy of aikido (respect and empathy). Status: confirmed (source: src/content/posts/искате-да-се-научите-да-се-защитавате-...-или.md, 2025-09-05).
- Training "не акцентува към боя и състезателния принцип". Status: confirmed (source: src/content/home.ts, copied from Wix home, 2026-10-13).
- Classes develop "координация, гъвкавост и издръжливост", discipline and calm. Status: confirmed (source: Wix home, docs/wix-audit/content/home.md, 2026-10-11).
- Partner training is central. Status: confirmed (source: src/content/posts/ролята-на-партньорствата-в-айкидо.md, 2026-06-23).
- A first class starts with "стойка, движение и безопасно падане (укеми)". Status: site copy written by the migration team, NOT from Wix: OWNER-CONFIRM (→ Q14). Source: src/content/home.ts "NEW" block, 2026-10-13.

DRAFT structure of one hour (for owner correction, not for publishing yet): поздрав и подготовка, загрявка, основни движения и падане, техника по двойки, успокояване и поздрав. Status: DRAFT, OWNER-CONFIRM (→ Q14). Nothing in the sources describes the running order.

## 4. Beginners' course (Курс за начинаещи)

### 4.1 What is confirmed about the 2024 edition (PAST FACT)

| Item | Content | Status |
|---|---|---|
| Audience | "Курс за начинаещи за над 16год." Women and men with no aikido experience, no special physical ability required | confirmed as a 2024 fact (source: src/content/posts/курс-за-начинаещи.md, published 2024-09-10) |
| Start | Introductory session and demonstration, Saturday 28.09.2024 | confirmed as a past fact (source: same post) |
| Schedule | Tuesday and Thursday from 20:00, Saturday from 10:00 | confirmed as a past fact (source: same post) |
| Length and price | "Общо 20 занимания - 130лв." | PAST FACT (2024). Today's price and whether the course still runs: OWNER-CONFIRM (→ Q6) |
| After the course | Participants can continue in the regular classes "провеждащи се всеки ден" | confirmed (source: same post). Note "всеки ден" conflicts with Monday and Friday rest days in schedule.ts: OWNER-CONFIRM (→ Q16) |

### 4.2 What is on the site now

- The page `/курс` is a registration form plus the contact card and a short "За курса" text: suitable for women and men with no experience, no special physical abilities, can continue in regular classes afterwards. Status: confirmed (source: src/components/pages/CoursePage.tsx; Wix /курс and the 2024 post, 2026-10-13).
- Newer posts (2025-09-05 and 2025-10-12) advertise "нов курс за начинаещи" and "Нов Курс за начинаещи - малки и големи" without dates or prices. Status: confirmed as announcements (source: src/content/posts/искате-да-се-научите-...-или.md; нов-курс-за-начинаещи-малки-и-големи.md). Current edition dates: OWNER-CONFIRM (→ Q6).
- The newest post says the new course is for "малки и големи". Whether there is a separate kids' course: OWNER-CONFIRM (→ Q6).

## 5. Seminars and camps (not regular classes)

Annual international summer camp in Varna (2026 edition: 5 to 7 June, fee 100 EUR per the post). Details and dates in history.md. Next dates: OWNER-CONFIRM (→ Q17).
