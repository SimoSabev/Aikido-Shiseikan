# Questions for the owner (morning of 2026-11-08)

Each item says what the site shows meanwhile (the safest default) and what your answer changes. Numbers like Q12 point to `dojo/open-questions.md`.

## Facts that parents and beginners ask first
1. **Kids' age (Q12).** From what age to what age is the kids group? The March 2025 post said 6 to 12. Meanwhile: no age is shown. Your answer adds the age next to the kids group and in the FAQ.
2. **Can a parent watch the class (Q23)?** And who leads the kids' class, only Sensei Getov or assistants too (Q9)? Meanwhile: nothing is said. The answers become two FAQ items.
3. **Prices (Q2, Q3).** Meanwhile: no prices. The site says the first class is free and you tell people the price by phone or at the first visit.
4. **"Кимоно не е нужно" and "стойка, движение и безопасно падане" (Q7, Q14).** These first-class lines were written by the migration team, not taken from Wix. Are they right?
5. **Entrance, changing room, what to bring (Q18, Q21, Q30).** Meanwhile: only the address is shown.

## Things written in the dojo's name
6. **The yearly summer seminar (Q17).** Is the summer seminar every year? Meanwhile: the site no longer says "every summer" or "annual", only the June 2026 seminar.
7. **Shihan Sato (Q10).** May we show his photo and rank on /сенсей? Meanwhile: shown, as on the Wix post.
8. **Founding year 1995 (Q43).** It comes only from the "30 years" post title. Meanwhile: removed from the data Google reads.
9. **The /спонсори meta says "бойни изкуства за самозащита".** That is the Wix text and is kept exactly for SEO, but it contradicts "aikido without competition". Keep it, or allow one change?
10. **The old /contact link** still goes to /курс, as on Wix. Should it go to the new /контакти page?

11a. **The seminar post's own text says „гости от цял свят на годишния…“.** It is the Wix excerpt of the post and also its Google description, so it was kept word for word. The rest of the site no longer says "every year" or "from around the world". Keep the post text as it is, or allow a change?
11b. **Privacy policy details (Q28, Q39).** How long do you keep sign-up data (the page says 12 months)? Is the dojo a registered club or company (name, ЕИК) that should be named as the data controller? Meanwhile: the dojo name and contacts are shown.
11c. **Are the Facebook group and Instagram the dojo's official accounts (Q35)?** They are linked in the footer and on /контакти, as on Wix.
11d. **The 19-second video in the course post:** is there speech in it? If yes, it needs subtitles for accessibility.
11e. **New practical questions:** is there parking near the hall, and can someone train in English (for visitors reading /en)?

## Go-live steps only you can do
11. **Lead delivery.** The form sends a real request, but nothing arrives until Resend is set up (or a webhook). Steps are in `docs/MIGRATION.md`.
12. **Admin panel for news.** It works on this computer now. To publish from the live site: GitHub account with 2FA, a private repo, push the code, import it in Vercel, create the Keystatic GitHub App, add 6 environment variables, redeploy. Every step is in `docs/ADMIN.md` (section 7, for the developer) and `docs/MIGRATION.md` (go-live checklist).
13. **Vercel plan.** The free Hobby plan is for non-commercial use, and the firewall rule that protects the form may need a paid plan. Which plan?
14. **Domain.** Where is aikidoshiseikan.com registered, and who runs its DNS (Wix?). This decides how the switch is done.

## Housekeeping you can do by hand
- Delete the empty folder `C:\c\` (made by mistake by a screenshot script; I am not allowed to delete outside the project).
- Delete the build folders `.next-a`, `.next-b`, `.next-c`, `.next-d`, `.next-d2` in the project (about 800 MB; ignored by git; my rules do not allow deleting whole folders).
- Your prompt hook writes every message into cmd, so any `>` in a message creates an empty file in the project folder. I deleted them all night; fixing the hook stops it.
