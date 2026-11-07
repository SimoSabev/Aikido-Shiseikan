/**
 * Weekly timetable, first transcribed from the dojo's "Седмична програма" flyer (Wix media
 * cfcc84_443d54a29abf48ca94bbf5b011bd9ede~mv2.png), which on Wix existed only as an image.
 * The classes live in src/content/data/schedule.json, which the owner edits in the admin
 * (/keystatic, "Програма"); src/content/schedule-check.ts fails the build on a bad entry.
 * They drive the timetable, the next-class rows, `?slot=` and the JSON-LD.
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
    ...(c.morning ? { morning: true } : {}),
  }))
  .toSorted((a, b) => a.day - b.day || a.start.localeCompare(b.start));

export const weekdays: readonly Weekday[] = [1, 2, 3, 4, 5, 6, 7];

/** Days without a class (Monday and Friday today). */
export const restDays: readonly Weekday[] = weekdays.filter((d) => !schedule.some((s) => s.day === d));

export function slotsForDay(day: Weekday): ClassSlot[] {
  return schedule
    .filter((slot) => slot.day === day)
    .toSorted((a, b) => a.start.localeCompare(b.start));
}

/** Varna's wall clock: the weekday and the minutes since midnight in Europe/Sofia. */
export interface SofiaClock {
  day: Weekday;
  minutes: number;
}

const SOFIA_PARTS = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Sofia",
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
  /** 0 = today, 1 = tomorrow, … */
  daysAhead: number;
}

/**
 * The next `count` classes that have not started yet, in Sofia time. This is what "next" means
 * everywhere on the site: the week's "Следваща" mark, the hero's next class and the hall's ring.
 */
export function upcomingClasses(date: Date = new Date(), count = 3): UpcomingClass[] {
  const now = sofiaClock(date);
  const out: UpcomingClass[] = [];
  for (let ahead = 0; ahead < 8 && out.length < count; ahead++) {
    const day = (((now.day - 1 + ahead) % 7) + 1) as Weekday;
    for (const slot of slotsForDay(day)) {
      if (ahead === 0 && toMinutes(slot.start) <= now.minutes) continue;
      out.push({ slot, daysAhead: ahead });
      if (out.length === count) break;
    }
  }
  return out;
}

/** The next class that has not started yet, or undefined for an empty timetable. */
export function nextClass(date: Date = new Date()): UpcomingClass | undefined {
  return upcomingClasses(date, 1)[0];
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
