# Policies: privacy, safeguarding, cancellation, holidays

Purpose: what the site says about personal data (an existing page) and DRAFT statements for children's safeguarding, cancellation and holiday scheduling. The privacy page text was written by the migration team on 2026-10 because Wix linked a privacy page that returned 404; the owner has not reviewed it. The three other policies do not exist in any source and are DRAFT only. Do not publish a DRAFT as the dojo's policy.

Last verified: 2026-10-13

Status format: `confirmed (source: <path>, <date>)`, `DRAFT, OWNER-CONFIRM (→ Qn)`. Paths are relative to the repo root.

## 1. Privacy (page exists)

Page: `/privacy-policy` (BG) and `/en/privacy-policy` (EN). Component: src/components/pages/PrivacyPage.tsx. Meta: "Политика за поверителност | Aikidoshiseikan". Marked "Последна актуализация: октомври 2026 г.". confirmed (source: src/components/pages/PrivacyPage.tsx; src/content/pages.ts, 2026-10-13).

Origin: new page, not a Wix page. Wix linked it but served 404 (source: docs/MIGRATION.md §2, 2026-10-11). The text is flagged in code as "Review with the dojo". Status of the whole page: OWNER-CONFIRM (→ Q28).

What the page says (summary, each line is a claim the dojo must be able to keep):

| Section | Summary of the page | Status |
|---|---|---|
| Кой обработва данните | Шисейкан Айкидо Доджо, Варна. Contact: shiseikan.dojo.varna@gmail.com, +359 888 005561 | contact confirmed (source: src/lib/site.ts, 2026-10-13). A legal controller name and registration are missing: OWNER-CONFIRM (→ Q39) |
| Какви данни събираме | First name, last name, phone, email and age, only when sent through the sign-up forms | confirmed as the form fields (source: src/components/LeadForm.tsx, 2026-10-13). Free-training form asks name, surname, phone, age (no email). Course form asks name, surname, phone, email (no age). Honeypot field is hidden |
| За какво ги използваме | Only to contact you about classes, groups and courses. No advertising, no sale of data | OWNER-CONFIRM (→ Q28) |
| Колко време ги пазим | Up to 12 months after the last contact, unless you become a member | OWNER-CONFIRM (→ Q28). Number invented by the migration team |
| Вашите права | Access, correction, deletion by email; right to complain to the Commission for Personal Data Protection | standard right, OWNER-CONFIRM that the dojo can handle requests (→ Q28) |
| Бисквитки | "Сайтът не използва рекламни или проследяващи бисквитки." | OWNER-CONFIRM (→ Q28). The code carries Google and Bing site-verification tags only (source: src/app/(bg)/layout.tsx, 2026-10-13). Check any analytics added later |

Delivery of form data: by email through Resend (planned) or a webhook, to the dojo email by default (source: src/lib/lead-delivery.ts, 2026-10-13; docs/MIGRATION.md §6). Resend is not installed yet. A processor named in the privacy text: OWNER-CONFIRM (→ Q28).

Children's data: the free-training form collects the age of a child. The page does not mention children or parents. DRAFT addition: "Когато записвате дете, данните се подават от родител или настойник." OWNER-CONFIRM (→ Q24, Q28).

Photos of children and members on the site: no consent text exists. OWNER-CONFIRM (→ Q27).

## 2. Children's safeguarding statement (DRAFT)

No source mentions safeguarding, child-protection, supervision ratios, background checks or insurance. The only related lines are "игрива, безопасна среда" (src/content/home.ts, 2026-10-13) and "дисциплина, екипна работа и самообладание" (kids post, 2025-03-06).

DRAFT text (BG) for the owner to correct. Not for publishing:

> Децата са наша отговорност. По време на тренировката те са под наблюдението на инструктор. Родителят води и взема детето от залата. Не снимаме деца без съгласието на родителя. Ако детето се чувства зле или се нарани, веднага се свързваме с родителя. Всяко дете е добре дошло, независимо от умения.

Each sentence is an invented draft until answered:

| Sentence | Open question |
|---|---|
| Under the supervision of an instructor | OWNER-CONFIRM (→ Q24) |
| Parent drops off and picks up | OWNER-CONFIRM (→ Q24) |
| No photos without parent consent | OWNER-CONFIRM (→ Q27) |
| Contact the parent when a child is ill or hurt | OWNER-CONFIRM (→ Q24) |
| Qualifications, first-aid training, background checks | OWNER-CONFIRM (→ Q24) |
| Insurance for children | OWNER-CONFIRM (→ Q40) |
| Whether a second adult is present in the kids' class | OWNER-CONFIRM (→ Q24) |

Status: DRAFT, OWNER-CONFIRM (→ Q24).

## 3. Cancellation policy (DRAFT)

No source. Items to settle: cancelling a trial class, cancelling a booked beginners' course, missed classes, freezing a membership, refunds.

DRAFT text (BG):

> Ако не можете да дойдете на първата тренировка, обадете се на +359 888 005561 или ни пишете. Ще изберем друг ден. Правилата за отсъствия и прекъсване на членство ще ви кажем при записването.

Status: DRAFT, OWNER-CONFIRM (→ Q25). Any refund or freeze rule: OWNER-CONFIRM (→ Q5, Q25).

## 4. Holiday and summer schedule policy (DRAFT)

No source says whether the dojo closes on public holidays, in August or between Christmas and New Year, or how changes are announced. The code assumes a fixed weekly schedule all year (source: src/content/schedule.ts, 2026-10-13). The summer camp each June is a separate event, not a closure (source: seminar post, 2026-07-14).

DRAFT text (BG):

> През официални празници и по време на лятната пауза програмата може да се променя. Промените обявяваме на страницата с програмата и във Facebook и Instagram. Ако не сте сигурни, обадете се на +359 888 005561.

Status: DRAFT, OWNER-CONFIRM (→ Q15). The "next class" chip on the site computes the next slot from the fixed timetable and would show a class on a holiday. Handling of closures in code: OWNER-CONFIRM (→ Q15).

## 5. Related pages and files

- Privacy page copy: src/components/pages/PrivacyPage.tsx (BG and EN in the same file).
- Form privacy note under each form: src/components/LeadForm.tsx ("С изпращането се съгласявате данните ви да бъдат използвани само за връзка с вас.").
- Email and phone: facts.md.
- Safeguarding relies on answers about instructors: people.md.
