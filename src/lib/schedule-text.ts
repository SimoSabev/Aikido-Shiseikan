import type { ClassKind, ClassSlot, UpcomingClass, Weekday } from "@/content/schedule";
import { kindOf, schedule, slotId } from "@/content/schedule";
import { weekCopy } from "@/content/week";
import type { Locale } from "./site";
import { localePath } from "./site";
import { t } from "./i18n";

/**
 * A weekday's name. Bulgarian writes it in lower case inside a sentence ("утре, вторник"), English
 * always with a capital; `mid` says the name does not open the line.
 */
export function dayName(locale: Locale, day: Weekday, { mid = false }: { mid?: boolean } = {}): string {
  const name = t(locale).days[day];
  return mid && locale === "bg" ? name.toLowerCase() : name;
}

/**
 * "днес, 19:00, Деца", "утре, 07:00, Възрастни сутрин", "сряда, 20:00, Възрастни": when, the hour and
 * the kind. `kindLabel` replaces the kind's usual name (the hero spells out who the mixed class is for).
 */
export function whenLabel(locale: Locale, { slot, daysAhead }: UpcomingClass, kindLabel?: string): string {
  const w = weekCopy[locale];
  const when = daysAhead === 0 ? w.today : daysAhead === 1 ? w.tomorrow : dayName(locale, slot.day, { mid: true });
  return `${when}, ${slot.start}, ${kindLabel ?? w.kinds[kindOf(slot)]}`;
}

export interface TimeLine {
  kind: ClassKind;
  /** "Вторник и четвъртък" */
  days: string;
  /** "19:00 до 20:00" */
  time: string;
}

function joinDays(days: string[], locale: Locale): string {
  const and = locale === "bg" ? "и" : "and";
  if (days.length === 1) return days[0];
  return `${days.slice(0, -1).join(", ")} ${and} ${days[days.length - 1]}`;
}

/**
 * One readable line per distinct time of a kind, straight from the timetable data (no second copy
 * to drift). With `mid` the first day name is mid-sentence too ("Сутрин вторник и четвъртък").
 */
export function timeLines(kind: ClassKind, locale: Locale, { mid = false }: { mid?: boolean } = {}): TimeLine[] {
  const byTime = new Map<string, Weekday[]>();
  for (const slot of schedule) {
    if (kindOf(slot) !== kind) continue;
    const key = `${slot.start} ${weekCopy[locale].to} ${slot.end}`;
    byTime.set(key, [...(byTime.get(key) ?? []), slot.day]);
  }
  return [...byTime.entries()]
    .toSorted(([, a], [, b]) => a[0] - b[0])
    .map(([time, days]) => {
      const names = days.toSorted((a, b) => a - b).map((day, i) => dayName(locale, day, { mid: mid || i > 0 }));
      return { kind, days: joinDays(names, locale), time };
    });
}

/** The sign-up link that preselects a class: /free-training?slot=2-19%3A00 (BookingForm reads it). */
export function slotHref(locale: Locale, slot: ClassSlot): string {
  return `${localePath(locale, "/free-training")}?slot=${encodeURIComponent(slotId(slot))}`;
}
