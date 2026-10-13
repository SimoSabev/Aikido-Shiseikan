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
5. EN is a real mirror of BG: same facts and structure. Copy lives in `src/content/home.ts` (home), `src/lib/i18n.ts` (UI strings), page components under `src/components/pages/`.
6. Do not touch Wix meta strings in `src/content/pages.ts` (see `shiseikan-seo-guard`). The H1 may change; the dojo name must stay in the visible text.
7. Self-audit with the checklist at the bottom of `dojo/voice-and-copy.md`, then run `node .claude/skills/avoid-ai-design/scripts/detect.mjs src`.
