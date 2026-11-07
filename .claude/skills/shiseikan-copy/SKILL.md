---
name: shiseikan-copy
description: Use when writing, editing or translating Bulgarian or English copy for the Shiseikan dojo site (headings, buttons, FAQ, form text, microcopy, EN mirror). Applies the dojo voice, the single CTA label, the glossary and a self-audit.
---

# Shiseikan copy

Load facts first with `shiseikan-context`. Rules live in `dojo/voice-and-copy.md`; read it, do not copy it here.

## Steps
1. Write BG first: formal "вие", short sentences, concrete facts (what, when, where, how to start).
2. One CTA label for the free-class intent: **Запиши се безплатно** (EN **Book your free class**). Secondary actions get different, descriptive labels (call, view schedule).
3. No em or en dashes. No words from the banned list in `dojo/voice-and-copy.md`. No hype, no promised results.
4. Use the glossary terms (татами, укеми, сейза, кю/дан, О-Сенсей) as defined there.
5. EN is a real mirror of BG: same facts and structure. Copy lives in `src/content/` as one `{ bg, en }` record per page: `landing.ts` (home), `schedule-page.ts`, `course-page.ts`, `free-training.ts` (and the privacy policy), `sensei.ts` (with its glossary), `contacts.ts`, `news-pages.ts`, `members.ts`, `faq.ts`; the shell in `navigation.ts`, the timetable words in `week.ts`, the form in `src/components/booking/booking-copy.ts`, a few UI strings in `src/lib/i18n.ts`. Posts are BG Markdown in `src/content/posts/`, edited by the owner in the admin (`/keystatic`). Page components under `src/components/pages/` hold no copy.
6. Do not touch Wix meta strings in `src/content/pages.ts` (see `shiseikan-seo-guard`). The H1 may change; the dojo name must stay in the visible text.
7. Self-audit with the checklist at the bottom of `dojo/voice-and-copy.md`, then run `node .claude/skills/avoid-ai-design/scripts/detect.mjs src`.
