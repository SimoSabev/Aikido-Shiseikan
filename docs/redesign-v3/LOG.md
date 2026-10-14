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

## Open problems
- The other session ("Overnight redesign prompt") is still committing design v2 to `main` in the shared folder; v3 must be merged onto its final state.
- The first "before" screenshots were invalid (a stale server served the page without CSS) and were deleted; retake from the final v2 state.
