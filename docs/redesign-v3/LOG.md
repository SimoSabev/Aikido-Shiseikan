# Redesign v3 log

Re-read this after any context summary. Branch `redesign-v3`.

## P0 Baseline (2026-10-14)
- Done: branch `redesign-v3` created; the uncommitted design-v2 work was snapshotted as commit 83c4d38. `npm run qa` on that state: ALL CHECKS PASSED (`qa-baseline.txt`). Added `scripts/shots.mjs` (desktop/phone screenshots).
- Problem: another session ("Overnight redesign prompt") was still editing the same folder and committing design v2 to `main`. HEAD was pointed back to `main` without touching files so its work stayed intact. The owner chose to stop that session; v3 starts from its final state.
- Next: when the folder is quiet, take the final v2 state onto `redesign-v3`, rerun the baseline QA and the before screenshots.

## P1 Research
- Done: `research.md` (identity, best-in-class, trends, motion specs with Emil Kowalski's rules). Contradictions in public sources (founding year, address on the AWA directory, "Toshko", Sofia branch, camp dates) go to open questions, not to the site.

## P2 Directions
- Done: three live directions in the guarded lab route (`src/app/(lab)`, `LAB=1`), screenshots in `shots/lab/`. Critic panel (workflow, five project critics): C "Поклон" wins with 4 of 5 votes and 397 points (A 388, B 362). `DECISION.md` has the merge list, palette, type and spacing.
- Built once for all directions and kept for production: `components/booking/BookingForm.tsx` (group choice, inline validation, states), `components/schedule/NextClasses.tsx`.
- The kind "family" is now "mixed" (смесена) in data, labels, legend, form, API (`group` field), `dojo/` and the schedule skill.
- Work happens in a git worktree in the scratchpad (branch `redesign-v3`) because the other session kept editing the main folder. Its final v2 state will be merged in when it stops.
- Next: P3 shell and home in direction C.

## Merge (2026-10-15)
- The other session finished design v2 part B on `main` and went offline. The worktree work was merged: v3 kept its shell, home, tokens, fonts, timetable and form; inner pages, posts, OG images and docs came from `main`. The folder itself is now on `redesign-v3`; the scratchpad worktree is removed. Valid before screenshots were taken from the final v2 build (`shots/before/`).

## P3 Shell and home
- Done: Golos Text, v3 tokens under the old names (every page reads them), header with phone sheet, footer (address headline, hours from the timetable, map, AWA), hero (headline with the teacher, offer for children and adults, button with phone, credentials, the seiza photograph; phone fold with photo strip and two next classes), next-class strip, the dojo's words beside the audiences, agenda timetable, instructor, FAQ, sign-up with what happens next (form first on phones), news, mirrored gallery. Lab route removed.

## P4 Inner pages
- Done: every inner page reads the v3 system; quieter inner H1, steps beside the free-training form, "смесена" wording in the parents block, icon call button so the phone bar CTA fits one line.

## P5 Motion
- Done: frame captures (`frames/`, `scripts/frames.mjs`), motion-reviewer pass, fixes: door opens from a slit with ease-out, offer and button at 0.35 to 0.56s, settled by about 1.2s, reveals 350ms, radio dot never from scale(0), keyboard-opened menu without motion.

## P6 QA
- Done: `npm run qa` all PASS (97/97), `scripts/flows.mjs` all PASS, seo-guardian PASS, Lighthouse mobile home and /програма: Accessibility 100, SEO 100, CLS 0 (performance 78 to 81, lowered by the local Kaspersky script injection). After screenshots in `shots/after/`.

## P7 Report
- Done: `REPORT.md` (Bulgarian). `CLAUDE.md`, `dojo/brand.md`, the brand and schedule skills, the rubric and the photo map describe v3.

## Open problems
- None blocking. Owner questions Q53 to Q55 added; Q1, Q7, Q12, Q34, Q43, Q46 still open.

## v3.1 (2026-10-25, overnight, owner's request)
- Owner: change the seiza hero photo, the schedule is bad (make it modern, easy, professional), use saturated colour like the logo.
- Next.js 16.4.0 had critical security advisories (builds failed every other run with a security fatal error): upgraded to 16.4.3 (commit `36014ff`).
- Logo-blue palette, throw photograph in the hero (unroll entrance), filterable timetable (`WeekSchedule.tsx`, new `schedule.css`), solid blue sign-up band on home and /free-training, white form card on /курс, NextStrip removed (the hero carries the next classes).
- Critics: slop-critic and mobile-conversion-critic. Applied: narrow rest-day columns, transparent day columns under an ink rule, no duplicate legend, next classes right under the hero button, credentials under a hairline, rest days last and filters in one row on phones, phone bar hidden on /програма.
- QA: `npm run qa` all PASS (97/97), `scripts/flows.mjs` all PASS, filter buttons checked in Chrome (all 9, Деца 2, Възрастни 6, Смесена 1). Results `qa-v3.1.txt`, screenshots `shots/v3.1/`.
