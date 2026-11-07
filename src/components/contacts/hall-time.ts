import type { ClassSlot, Weekday } from "@/content/schedule";
import { schedule, slotId } from "@/content/schedule";

const MINUTES_PER_DAY = 1440;
const MINUTES_PER_WEEK = 7 * MINUTES_PER_DAY;
const SOFIA_WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export interface HallItem {
  slot: ClassSlot;
  /** under way right now */
  isOn: boolean;
}

/**
 * What the hall line says: the classes still to come today (one under way included),
 * or, when the day is done, the next class and how many days ahead it is.
 */
export interface HallState {
  isToday: boolean;
  items: readonly HallItem[];
  daysAhead: number;
  /** slotId of the class the week rings */
  ringId: string;
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** Weekday 1..7 and minutes since midnight in Varna (Europe/Sofia). */
function sofiaClock(date: Date): { day: Weekday; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Sofia",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = (SOFIA_WEEKDAYS.indexOf(get("weekday")) + 1) as Weekday;
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export function hallState(date: Date): HallState | null {
  if (!schedule.length) return null;
  const now = sofiaClock(date);
  const left = schedule
    .filter((slot) => slot.day === now.day && toMinutes(slot.end) > now.minutes)
    .toSorted((a, b) => a.start.localeCompare(b.start));

  if (left.length) {
    return {
      isToday: true,
      items: left.map((slot) => ({ slot, isOn: toMinutes(slot.start) <= now.minutes })),
      daysAhead: 0,
      ringId: slotId(left[0]),
    };
  }

  const weekNow = (now.day - 1) * MINUTES_PER_DAY + now.minutes;
  const ahead = (slot: ClassSlot) =>
    ((((slot.day - 1) * MINUTES_PER_DAY + toMinutes(slot.start) - weekNow) % MINUTES_PER_WEEK) + MINUTES_PER_WEEK) % MINUTES_PER_WEEK;
  const next = schedule.reduce((best, slot) => (ahead(slot) < ahead(best) ? slot : best));
  return {
    isToday: false,
    items: [{ slot: next, isOn: false }],
    daysAhead: (next.day - now.day + 7) % 7,
    ringId: slotId(next),
  };
}
