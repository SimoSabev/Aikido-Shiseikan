---
name: shiseikan-context
description: Use BEFORE writing or editing any copy, content, FAQ, schema or page text for the Shiseikan Aikido Dojo site, or when answering a question about the dojo (who, where, when, prices, history, ranks). Loads the right dojo/ files and enforces the never-invent rule with OWNER-CONFIRM markers. Not for styling (shiseikan-brand) or wording rules (shiseikan-copy).
---

# Shiseikan context loader

Facts about the dojo live in `dojo/`. Never answer from memory or invent.

## Steps
1. Read `dojo/README.md` (index), then only the files the task needs:
   - names, address, phone, email, hours: `dojo/facts.md`
   - people and ranks: `dojo/people.md`; groups and ages: `dojo/classes.md`
   - history and dates: `dojo/history.md`; prices and the free class: `dojo/offer-and-pricing.md`
   - first visit: `dojo/first-class.md`; questions parents ask: `dojo/faq.md`
   - how to find us: `dojo/location.md`; policies: `dojo/policies.md`
2. Every fact there carries `confirmed (source: ...)` or `OWNER-CONFIRM`. Use only confirmed facts as facts.
3. If the task needs a fact that is OWNER-CONFIRM or missing:
   - write a visible placeholder in the code, with a `// OWNER-CONFIRM: <what>` comment and the most conservative default;
   - append the question (BG and EN, why it matters, default used) to `dojo/open-questions.md` and `docs/overnight/QUESTIONS.md`.
4. Never invent prices, ages, years, ranks, names, reviews, testimonials, member counts or certifications. Never fake social proof.
5. The schedule is data in `src/content/data/schedule.json`, which the owner edits in the admin (`/keystatic`, "Програма"); `src/content/schedule.ts` reads it and `schedule-check.ts` fails the build on a bad entry. `dojo/classes.md` only mirrors it. Use the `shiseikan-schedule` skill to change it.
6. Then write the copy with the `shiseikan-copy` skill.
