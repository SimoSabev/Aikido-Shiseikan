---
name: shiseikan-schedule
description: Use when changing or displaying the class timetable on the Shiseikan site (times, groups, colours, next-class rows, the agenda timetable, ?slot= preselect in the booking form). Explains the data model and the safe way to change a class time.
---

# Shiseikan schedule

Source of truth: `src/content/data/schedule.json`, which the owner edits in the admin (`/keystatic`, "Програма", see `docs/ADMIN.md`). `src/content/schedule.ts` reads it (the weekday is stored as text, `"2"`) and keeps every export; `src/content/schedule-check.ts` fails the build on a bad time, an end before the start, an unknown group or two classes with the same day and start. `dojo/classes.md` only mirrors it.

## How it works
- `schedule` is a list of slots `{ day (1=Mon..7=Sun), start, end, group, morning? }`, times in Europe/Sofia. `morning` counts only on an adults' class (schedule.ts drops it elsewhere). The contacts hall (`HallWeek.tsx`) has one row per distinct start time, so a new start time needs no CSS change.
- Groups and kinds (owner decision 2026-10-14): only **деца** (`kids`), **възрастни** (`adults`, with the morning class as its own kind `morning`) and **смесена** (`mixed`, the Sunday class where children and adults train together). Never "family" or "семейно"; never "Малки деца" in visible text.
- `kindOf(slot)` gives the colour kind: kids teal, morning sky, adults indigo, mixed violet (tokens `--c-*` and tints `--t-*` in `globals.css`, applied with `data-kind`).
- `upcomingClasses(date, count)` returns only classes that have not started yet, wrapping into next week (Sunday night works).
- `slotId(slot)` = `"<day>-<start>"` (e.g. `3-20:00`); `slotById` reverses it.
- Next-class rows (`src/components/schedule/NextClasses.tsx`, one next class per audience via `nextRows.ts`) and the agenda timetable (`src/components/WeekSchedule.tsx`) link to `/free-training?slot=<id>`. `src/components/booking/BookingForm.tsx` reads `?slot=`, preselects the matching group and sends hidden `slot` and `group` fields; `src/app/api/lead/route.ts` validates them with `slotById` and `classKinds`.
- Footer hours come from `hoursByDay()` in `src/lib/schedule-text.ts`; audience lines from `timeLines()`.

## Changing a class time safely
1. Edit only `src/content/data/schedule.json` (or let the owner do it in the admin). Ids change with the start time, so search for old ids (`grep -rn "3-20:00" src dojo`).
2. Update `dojo/classes.md` and `dojo/facts.md` hours. JSON-LD opening hours derive from `schedule` (`src/components/JsonLd.tsx`), so no edit there.
3. Test: Sunday night wraps to next week, `?slot=` preselect from the hero rows and from the timetable (desktop and phone), then `npm run qa`.
4. Holidays or summer changes are OWNER-CONFIRM (see `dojo/open-questions.md`).
