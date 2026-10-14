---
name: shiseikan-schedule
description: Use when changing or displaying the class timetable on the Shiseikan site (times, groups, colours, next-class chips, hero class cells, week schedule, ?slot= preselect in the sign-up form). Explains the data model and the safe way to change a class time.
---

# Shiseikan schedule

Source of truth: `src/content/schedule.ts`. `dojo/classes.md` only mirrors it.

## How it works
- `schedule` is a list of slots `{ day (1=Mon..7=Sun), start, end, group, morning? }`, times in Europe/Sofia. `restDays` are Monday and Friday.
- `kindOf(slot)` gives the colour kind: kids teal, morning sky, adults indigo, mixed violet (the Sunday class, children and adults together; never "family" or "семейно") (tokens `--c-*` in `globals.css`).
- `upcomingClasses(date, count)` returns only classes that have not started yet, wrapping into next week (Sunday night works). `nextClass` also counts a class in progress.
- `slotId(slot)` = `"<day>-<start>"` (e.g. `3-20:00`); `slotById` reverses it.
- Hero rows (`src/components/home/NextClassRows.tsx`, one next class per audience via `nextRows.ts`) and timetable blocks (`src/components/WeekSchedule.tsx`) link to `/free-training?slot=<id>`; `src/components/LeadForm.tsx` reads `?slot=` and sends a hidden `slot` field; `src/app/api/lead/route.ts` validates it with `slotById`.

## Changing a class time safely
1. Edit only `schedule.ts`. Ids change with the start time, so search for old ids (`grep -rn "3-20:00" src dojo`).
2. Update `dojo/classes.md` and `dojo/facts.md` hours. JSON-LD opening hours derive from `schedule` (`src/components/JsonLd.tsx`), so no edit there.
3. Test: Sunday night wraps to next week, `?slot=` preselect from hero and from a timetable block (desktop and phone), then `npm run qa`.
4. Holidays or summer changes are OWNER-CONFIRM (see `dojo/open-questions.md`).
