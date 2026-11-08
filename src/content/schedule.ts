/**
 * Weekly timetable, first transcribed from the dojo's "Седмична програма" flyer (Wix media
 * cfcc84_443d54a29abf48ca94bbf5b011bd9ede~mv2.png), which on Wix existed only as an image.
 * The classes live in src/content/data/schedule.json, which the owner edits in the admin
 * (/keystatic, "Програма"); src/content/schedule-check.ts fails the build on a bad entry.
 * They drive the timetable, the next-class rows, `?slot=` and the JSON-LD. The same file holds the
 * owner's cancellations by date (a holiday, a closed hall): the next-class rows skip a cancelled
 * class and the week marks it, for the coming seven days.
 */
import data from "./data/schedule.json";

export type Group = "kids" | "adults" | "mixed";

/** ISO weekday: 1 = Monday … 7 = Sunday */
export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface ClassSlot {
  day: Weekday;
  start: string; // "HH:MM", Europe/Sofia
  end: string;
  group: Group;
  morning?: boolean;
}

/** The admin stores the weekday as text ("2"); everything else reads it as a number. */
export const schedule: readonly ClassSlot[] = data.classes
  .map((c): ClassSlot => ({
    day: Number(c.day) as Weekday,
    start: c.start,
    end: c.end,
    group: c.group as Group,
    // "Сутрешна" only colours an adults' class; on kids or the mixed class the admin's tick is ignored.
    ...(c.morning && c.group === "adults" ? { morning: true } : {}),
  }))
  .toSorted((a, b) => a.day - b.day || a.start.localeCompare(b.start));

export const weekdays: readonly Weekday[] = [1, 2, 3, 4, 5, 6, 7];

/** One cancellation from the admin: the days `from` to `to` (both "YYYY-MM-DD"), one class or the whole day. */
export interface Cancellation {
  from: string;
  to: string;
  /** "HH:MM" of the one class, or null for every class on those days */
  start: string | null;
}

/** How the admin writes a cancellation (an empty "до" or "час" is null or ""). */
export interface RawCancellation {
  from: string | null;
  to?: string | null;
  start?: string | null;
}

/** The admin's cancellations; schedule-check.ts fails the build on one without a start date. */
export const cancellations: readonly Cancellation[] = ((data as { cancellations?: RawCancellation[] }).cancellations ?? [])
  .filter((c): c is RawCancellation & { from: string } => Boolean(c.from))
  .map((c) => ({ from: c.from, to: c.to || c.from, start: c.start?.trim() || null }));

/** Is this class cancelled on this date ("YYYY-MM-DD", Sofia)? The caller passes a date on the class's weekday. */
export function isCancelled(slot: ClassSlot, date: string): boolean {
  return cancellations.some((c) => date >= c.from && date <= c.to && (c.start === null || c.start === slot.start));
}

/** "2026-12-29" plus `days` calendar days, with no clock and no daylight-saving step involved. */
export function addDays(date: string, days: number): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

export function slotsForDay(day: Weekday): ClassSlot[] {
  return schedule
    .filter((slot) => slot.day === day)
    .toSorted((a, b) => a.start.localeCompare(b.start));
}

/** Varna's wall clock: the weekday and the minutes since midnight in Europe/Sofia. */
export interface SofiaClock {
  day: Weekday;
  minutes: number;
  /** the calendar date in Varna, "YYYY-MM-DD" */
  date: string;
}

const SOFIA_PARTS = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Sofia",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const WEEKDAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function sofiaClock(date: Date): SofiaClock {
  const parts = SOFIA_PARTS.formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    day: (WEEKDAY_NAMES.indexOf(get("weekday")) + 1) as Weekday,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
    date: `${get("year")}-${get("month")}-${get("day")}`,
  };
}

/** "19:30" as 1170 minutes since midnight. */
export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** Visual kind of a class — one colour each across the whole site. */
export type ClassKind = "kids" | "adults" | "morning" | "mixed";

export function kindOf(slot: ClassSlot): ClassKind {
  if (slot.group === "adults" && slot.morning) return "morning";
  return slot.group;
}

export const classKinds: readonly ClassKind[] = ["kids", "morning", "adults", "mixed"];

export interface UpcomingClass {
  slot: ClassSlot;
  /** 0 = today, 1 = tomorrow, … (7 or more after a cancellation: the label then names the date) */
  daysAhead: number;
  /** "YYYY-MM-DD" in Varna */
  date?: string;
}

/** How far ahead "next class" looks: past a long closure (a holiday fortnight) it still finds one. */
const LOOKAHEAD_DAYS = 63;

/**
 * The next `count` classes that have not started yet and are not cancelled, in Sofia time. This is
 * what "next" means everywhere on the site: the week's "Следваща" mark, the hero's next class and
 * the hall's ring.
 */
export function upcomingClasses(date: Date = new Date(), count = 3): UpcomingClass[] {
  const now = sofiaClock(date);
  const out: UpcomingClass[] = [];
  for (let ahead = 0; ahead < LOOKAHEAD_DAYS && out.length < count; ahead++) {
    const day = (((now.day - 1 + ahead) % 7) + 1) as Weekday;
    const on = addDays(now.date, ahead);
    for (const slot of slotsForDay(day)) {
      if (ahead === 0 && toMinutes(slot.start) <= now.minutes) continue;
      if (isCancelled(slot, on)) continue;
      out.push({ slot, daysAhead: ahead, date: on });
      if (out.length === count) break;
    }
  }
  return out;
}

/** The next class that has not started yet, or undefined for an empty timetable. */
export function nextClass(date: Date = new Date()): UpcomingClass | undefined {
  return upcomingClasses(date, 1)[0];
}

/**
 * The classes of the coming seven days that are cancelled, by slotId. A class counts on its next
 * date that has not ended yet (today's if it is still on, else next week's), which is the date the
 * week shows it for.
 */
export function cancelledThisWeek(date: Date = new Date()): Set<string> {
  const now = sofiaClock(date);
  const out = new Set<string>();
  for (const slot of schedule) {
    let ahead = (slot.day - now.day + 7) % 7;
    if (ahead === 0 && toMinutes(slot.end) <= now.minutes) ahead = 7;
    if (isCancelled(slot, addDays(now.date, ahead))) out.add(slotId(slot));
  }
  return out;
}

/** Stable id used in links (?slot=3-20:00) to preselect a class in the sign-up form. */
export function slotId(slot: ClassSlot): string {
  return `${slot.day}-${slot.start}`;
}

export function slotById(id: string): ClassSlot | undefined {
  return schedule.find((s) => slotId(s) === id);
}

/** The weekday in Varna right now (1 = Monday … 7 = Sunday), for marking "today" in the timetable. */
export function sofiaWeekday(date: Date = new Date()): Weekday {
  return sofiaClock(date).day;
}
