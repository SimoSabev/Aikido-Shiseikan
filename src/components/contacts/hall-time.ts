import type { ClassSlot } from "@/content/schedule";
import { nextClass, slotId, slotsForDay, sofiaClock, toMinutes } from "@/content/schedule";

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
  /** slotId of the class the week rings: the next one not started, the same class the week marks "Следваща" */
  ringId: string;
}

/** The hall's live line over the timetable's own clock and "next class" (src/content/schedule.ts). */
export function hallState(date: Date): HallState | null {
  const next = nextClass(date);
  if (!next) return null;
  const now = sofiaClock(date);
  const ringId = slotId(next.slot);
  const left = slotsForDay(now.day).filter((slot) => toMinutes(slot.end) > now.minutes);

  if (left.length) {
    return {
      isToday: true,
      items: left.map((slot) => ({ slot, isOn: toMinutes(slot.start) <= now.minutes })),
      daysAhead: 0,
      ringId,
    };
  }
  return { isToday: false, items: [{ slot: next.slot, isOn: false }], daysAhead: next.daysAhead, ringId };
}
