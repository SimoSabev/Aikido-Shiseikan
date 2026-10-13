/**
 * Weekly timetable — transcribed from the dojo's "Седмична програма" flyer
 * (Wix media cfcc84_443d54a29abf48ca94bbf5b011bd9ede~mv2.png), which on Wix
 * existed only as an image. Kept as data so it is crawlable, accessible and
 * drives the "next class" chip and JSON-LD.
 */

export type Group = "kids" | "adults" | "family";

/** ISO weekday: 1 = Monday … 7 = Sunday */
export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface ClassSlot {
  day: Weekday;
  start: string; // "HH:MM", Europe/Sofia
  end: string;
  group: Group;
  morning?: boolean;
}

export const schedule: readonly ClassSlot[] = [
  { day: 2, start: "07:00", end: "08:00", group: "adults", morning: true },
  { day: 2, start: "19:00", end: "20:00", group: "kids" },
  { day: 2, start: "20:00", end: "21:00", group: "adults" },
  { day: 3, start: "20:00", end: "21:00", group: "adults" },
  { day: 4, start: "07:00", end: "08:00", group: "adults", morning: true },
  { day: 4, start: "19:00", end: "20:00", group: "kids" },
  { day: 4, start: "20:00", end: "21:00", group: "adults" },
  { day: 6, start: "10:00", end: "11:00", group: "adults" },
  { day: 7, start: "10:00", end: "11:00", group: "family" },
];

export const restDays: readonly Weekday[] = [1, 5];

export const weekdays: readonly Weekday[] = [1, 2, 3, 4, 5, 6, 7];

export function slotsForDay(day: Weekday): ClassSlot[] {
  return schedule
    .filter((slot) => slot.day === day)
    .toSorted((a, b) => a.start.localeCompare(b.start));
}

const SOFIA_TZ = "Europe/Sofia";

interface SofiaNow {
  day: Weekday;
  minutes: number;
}

function sofiaNow(date: Date): SofiaNow {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: SOFIA_TZ,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const dayIndex = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(get("weekday"));
  return {
    day: (dayIndex + 1) as Weekday,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export interface NextClass {
  slot: ClassSlot;
  /** 0 = today, 1 = tomorrow, … */
  daysAhead: number;
  inProgress: boolean;
}

/** Next (or currently running) class relative to `date`, in Sofia time. */
export function nextClass(date: Date = new Date()): NextClass {
  const now = sofiaNow(date);
  for (let ahead = 0; ahead < 8; ahead++) {
    const day = (((now.day - 1 + ahead) % 7) + 1) as Weekday;
    for (const slot of slotsForDay(day)) {
      const endsLater = toMinutes(slot.end) > now.minutes;
      if (ahead > 0 || endsLater) {
        const inProgress = ahead === 0 && toMinutes(slot.start) <= now.minutes;
        return { slot, daysAhead: ahead, inProgress };
      }
    }
  }
  return { slot: schedule[0], daysAhead: 0, inProgress: false };
}

/** Visual kind of a class — one colour each across the whole site. */
export type ClassKind = "kids" | "adults" | "morning" | "family";

export function kindOf(slot: ClassSlot): ClassKind {
  if (slot.group === "adults" && slot.morning) return "morning";
  return slot.group;
}

export const classKinds: readonly ClassKind[] = ["kids", "morning", "adults", "family"];

/** Distinct start times, ascending — rows of the timetable matrix. */
export function startTimes(): string[] {
  return [...new Set(schedule.map((s) => s.start))].toSorted();
}

export function slotAt(day: Weekday, start: string): ClassSlot | undefined {
  return schedule.find((s) => s.day === day && s.start === start);
}

export interface UpcomingClass {
  slot: ClassSlot;
  /** 0 = today, 1 = tomorrow, … */
  daysAhead: number;
}

/** The next `count` classes that can still be joined (not yet started), in Sofia time. */
export function upcomingClasses(date: Date = new Date(), count = 3): UpcomingClass[] {
  const now = sofiaNow(date);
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

/** Stable id used in links (?slot=3-20:00) to preselect a class in the sign-up form. */
export function slotId(slot: ClassSlot): string {
  return `${slot.day}-${slot.start}`;
}

export function slotById(id: string): ClassSlot | undefined {
  return schedule.find((s) => slotId(s) === id);
}
