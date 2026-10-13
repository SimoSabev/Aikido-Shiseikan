# FAQ: answers from confirmed facts only

Purpose: ready-to-publish questions and answers for visitors, built only from facts marked `confirmed` in the other dojo/ files. An answer that cannot be given from a confirmed fact does not guess: it gives the safe sentence (call the head instructor) and links to the owner question in open-questions.md. Bulgarian answers use the formal "вие", short sentences, no dashes.

Last verified: 2026-10-13

Status format: `confirmed (source: <path>, <date>)`, `PARTIAL` (part confirmed, part OWNER-CONFIRM), or `NOT ANSWERABLE (→ Qn)`. Paths are relative to the repo root. Do not publish a NOT ANSWERABLE or PARTIAL answer with its open part filled in.

If a DRAFT answer here contradicts a later owner answer, the owner's answer wins and this file must be updated the same day.

## 1. Starting and fitness

### 1.1 От каква възраст може да започне детето ми?

BG answer: "Детската група е за малки деца. През март 2025 г. представихме група за начинаещи за деца от 6 до 12 години. Точната възраст за вашето дете ще ви кажем по телефон: +359 888 005561."

Status: PARTIAL. Confirmed: kids train Tue and Thu 19:00 to 20:00 (source: src/content/schedule.ts, 2026-10-13) and the 6 to 12 group (source: src/content/posts/запишете-детето-си-в-група-за-начинаещи-по-айкидо.md, 2025-03-06). Current minimum and maximum age: NOT ANSWERABLE (→ Q12).

### 1.2 Подходящо ли е за възрастни начинаещи?

BG answer: "Да. Курсът за начинаещи е за жени и мъже без опит в айкидо. Не се изискват специални физически способности."

Status: confirmed (source: src/content/posts/курс-за-начинаещи.md, 2024-09-10; src/components/pages/CoursePage.tsx, 2026-10-13). The 2024 course was for people over 16. Current minimum age: OWNER-CONFIRM (→ Q12).

### 1.3 Трябва ли да съм във форма или гъвкав?

BG answer: "Не. Не са нужни опит и специална подготовка. Заниманията развиват координация, гъвкавост и издръжливост."

Status: confirmed (source: docs/wix-audit/content/home.md, 2026-10-11; src/components/pages/FreeTrainingPage.tsx, 2026-10-13).

### 1.4 Късно ли е да започна, ако съм над 40 или 50?

BG answer: "Няма възраст, която изключваме в нашето описание. За подробности се обадете на +359 888 005561."

Status: NOT ANSWERABLE (→ Q12). No source gives an upper age. Do not write "няма горна граница" as a promise. The two sentences above only avoid a claim.

### 1.5 Подходящо ли е за жени?

BG answer: "Да. Курсът е подходящ за жени и мъже."

Status: confirmed (source: src/content/posts/курс-за-начинаещи.md, 2024-09-10).

## 2. Safety and injuries

### 2.1 Опасно ли е? Може ли да се нараня?

BG answer: "Тренираме с партньор и се учим да контролираме силата и скоростта си. Това помага да се избягват наранявания. Започваме с основите, включително безопасно падане. Ако имате контузия или здравословен проблем, кажете на инструктора преди тренировката."

Status: PARTIAL. Confirmed: partner controls force and speed to avoid injuries (source: src/content/posts/ролята-на-партньорствата-в-айкидо.md, 2026-06-23). "Започваме с основите, включително безопасно падане" is site copy written by the migration team (source: src/content/home.ts, 2026-10-13): OWNER-CONFIRM (→ Q14). Last sentence is a DRAFT: OWNER-CONFIRM (→ Q26). Insurance and first aid: NOT ANSWERABLE (→ Q40, Q24).

### 2.2 Безопасно ли е за деца?

BG answer: "Децата тренират в игрива и безопасна среда с акцент върху координация, дисциплина и самообладание."

Status: confirmed as site copy only (source: src/content/home.ts, 2026-10-13). Evidence behind "безопасна" (adult supervision, group size, qualified teacher): NOT ANSWERABLE (→ Q24).

### 2.3 Трябва ли ми медицинска бележка?

BG answer: "Обадете се на +359 888 005561 и ще ви кажем какво е нужно."

Status: NOT ANSWERABLE (→ Q26). No source states a requirement.

## 3. First class, clothing, uniform

### 3.1 Какво да облека на първата тренировка?

BG answer: "Достатъчен е спортен екип. Кимоно не е нужно за първата тренировка."

Status: confirmed as current site copy (source: src/content/home.ts, src/components/pages/FreeTrainingPage.tsx, 2026-10-13). Not from Wix, written by the migration team: OWNER-CONFIRM (→ Q7). Footwear, jewellery, nails: see first-class.md (DRAFT, → Q21, Q30).

### 3.2 Кога да си купя кимоно (ги)?

BG answer: "След първата тренировка. Ще ви кажем кога и къде."

Status: NOT ANSWERABLE (→ Q7). Only "not needed for the first class" is on the site. Price and where to buy: no source.

### 3.3 Може ли родителите да гледат тренировката?

BG answer: "Обадете се на +359 888 005561 и ще ви обясним как най-добре да присъствате."

Status: NOT ANSWERABLE (→ Q23). The Wix home says "Ела, виж залата и се запиши" (source: docs/wix-audit/content/home.md, 2026-10-11), which supports visiting the hall but not watching a class.

## 4. Money and trial

### 4.1 Колко струва?

BG answer: "Първата тренировка е безплатна. Цените за редовните занимания ви съобщаваме по телефон или при първото посещение: +359 888 005561."

Status: PARTIAL. Free first class: confirmed (source: docs/wix-audit/content/home.md, 2026-10-11; src/content/home.ts, 2026-10-13). Prices: NOT ANSWERABLE (→ Q2, Q3). Do not quote the 2024 course price (130 лв) as current (→ Q6).

### 4.2 Как се плаща?

BG answer: "Ще ви обясним начина на плащане при записването."

Status: NOT ANSWERABLE (→ Q5).

### 4.3 Има ли отстъпки за семейства или братя и сестри?

BG answer: "Попитайте ни по телефон."

Status: NOT ANSWERABLE (→ Q4).

### 4.4 Наистина ли първата тренировка е безплатна? Има ли уловка?

BG answer: "Първата тренировка е безплатна. Елате, вижте залата и решете спокойно."

Status: confirmed as current site copy (source: src/content/home.ts, 2026-10-13; Wix home docs/wix-audit/content/home.md, 2026-10-11). Conditions (one per person, which groups): NOT ANSWERABLE (→ Q1). Avoid the word "уловка" on the site.

### 4.5 Мога ли да се откажа? Какво става, ако не дойда?

BG answer: "След безплатната тренировка решавате спокойно дали да продължите."

Status: PARTIAL. Confirmed: "Решете спокойно" (source: src/content/home.ts, 2026-10-13). Cancellation, no-show and membership termination rules: NOT ANSWERABLE (→ Q25).

### 4.6 Как да се запиша?

BG answer: "Попълнете формуляра на страницата за безплатна тренировка или се обадете на +359 888 005561. Ще ви се обадим, за да изберем удобен ден."

Status: confirmed as current site copy (source: src/components/pages/FreeTrainingPage.tsx, 2026-10-13). Reply time: OWNER-CONFIRM (→ Q34).

## 5. Grading, competition, style

### 5.1 Има ли пояси и изпити?

BG answer: "Айкидо има дан степени. Нашият главен инструктор Тодор Гетов е VI Дан Айкикай. Как се полагат изпитите в доджото ще ви обясним лично."

Status: PARTIAL. Confirmed: Sensei Getov is VI Dan Aikikai (source: src/lib/site.ts, 2026-10-13); AWA seminars cover "сертифициране, необходимо за израстване в AWA дан-степени" (source: seminar post, 2026-07-14). Kyu levels, belt colours, how often exams are held, who examines, fees, kids' system: NOT ANSWERABLE (→ Q29).

### 5.2 Защо няма състезания?

BG answer: "Обучението по айкидо не акцентува към боя и състезателния принцип. Бойните знания развиват защитните навици и поведението в житейски ситуации. Подпомагат се лидерските умения, работата в екип и вземането на решения, за които се носи отговорност."

Status: confirmed (source: src/content/home.ts, copied from docs/wix-audit/content/home.md, 2026-10-11). Do not add historical explanation about the founder's views: not in any dojo source.

### 5.3 С какво айкидо се различава от другите бойни изкуства?

BG answer: "Айкидо е традиционно японско бойно изкуство, създадено от О'Сенсей Морихей Уешиба. Включва техники за задържане и хвърляне, с голи ръце и с оръжие. Основава се на изграждането на здрав и устойчив център за адекватно и неагресивно справяне с конфликтни ситуации. Няма състезателен принцип."

Status: confirmed (source: src/content/posts/курс-за-начинаещи.md, 2024-09-10; src/content/home.ts, 2026-10-13). Rule: no comparisons that rank aikido against boxing, judo, karate, BJJ or MMA. No source supports them.

### 5.4 Ефективно ли е за самозащита?

BG answer: "Айкидо предлага ефективни техники за самозащита, използвани в точния момент, на правилното място, с нужната сила и умения. Освен това ви учи да избягвате атаки и да решавате конфликти. Курсът дава основите на хвърлянията, контрола на ставите и избягването на атаки."

Status: confirmed as the dojo's own wording (source: src/content/posts/курс-за-начинаещи.md, 2024-09-10; src/content/posts/искате-да-се-научите-да-се-защитавате-...-или.md, 2025-09-05; src/content/home.ts, 2026-10-13). Rule: no guarantee wording ("ще се защитите винаги", "100%", "гарантирано"). The wording above is only the dojo's own claim, kept at its own strength.

## 6. About the dojo

### 6.1 Къде се намира?

BG answer: "Варна, ул. „Петко Стайнов“ 3, ССБ „Успех“, ет. 4."

Status: confirmed (source: src/lib/site.ts, 2026-10-13). Entrance, parking and transport: see location.md (→ Q18, Q19, Q20).

### 6.2 Кога тренирате?

BG answer: "Вторник: 7:00 (възрастни), 19:00 (малки деца), 20:00 (възрастни). Сряда: 20:00 (възрастни). Четвъртък: 7:00 (възрастни), 19:00 (малки деца), 20:00 (възрастни). Събота: 10:00 (възрастни). Неделя: 10:00 (малки деца и възрастни заедно). Всяка тренировка е един час."

Status: confirmed (source: src/content/schedule.ts; https://www.aikidoshiseikan.com/програма, 2026-10-13). Current today: OWNER-CONFIRM (→ Q11). Holidays and summer: NOT ANSWERABLE (→ Q15).

### 6.3 Кой е инструкторът?

BG answer: "Главен инструктор е Сенсей Тодор Гетов, VI Дан Айкикай. Практикува айкидо от 1990 г."

Status: confirmed (source: src/lib/site.ts; seminar post, 2026-07-14). Other instructors: NOT ANSWERABLE (→ Q9).

### 6.4 Към коя организация сте?

BG answer: "Шисейкан Айкидо Доджо е част от Aikido World Alliance (AWA)."

Status: confirmed (source: src/lib/site.ts `affiliation`; seminar post, 2026-07-14).

### 6.5 Колко години съществува доджото?

BG answer: "Най-добре е да попитате нас."

Status: NOT ANSWERABLE (→ Q43). Do not print "30 години" or "35 години" as the dojo's age until the founding year is confirmed.

## 7. Questions with no answer yet: index

| FAQ item | Open question |
|---|---|
| Minimum and maximum age | Q12 |
| Prices, discounts, payment | Q2, Q3, Q4, Q5, Q6 |
| Gi: when and where | Q7 |
| Parents watching, waiting area | Q23 |
| Medical note, health declaration, insurance | Q26, Q40 |
| Belt and exam system | Q29 |
| Cancellation, no-show, freeze | Q25 |
| Dojo age | Q43 |

## Where these answers ship
The home page FAQ (`src/content/faq.ts`, BG and EN) uses only these confirmed answers: 3.1 (clothes), 1.3 (fitness), 4.4 (free), 5.2 (no competitions), 4.6 (how to book) and a "can I call" answer built from the confirmed phone contact (dojo/people.md). The same list also feeds the FAQPage JSON-LD on `/free-training` (BG and EN), where the questions are visible. The phone answer prints no hours or call-back promise until Q47 is answered.
