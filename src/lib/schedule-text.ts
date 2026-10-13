import type { ClassKind, Weekday } from "@/content/schedule";
import { kindOf, schedule } from "@/content/schedule";
import type { Locale } from "./site";
import { t } from "./i18n";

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

/** One readable line per distinct time of a kind, straight from the timetable data (no second copy to drift). */
export function timeLines(kind: ClassKind, locale: Locale): TimeLine[] {
  const d = t(locale);
  const byTime = new Map<string, Weekday[]>();
  for (const slot of schedule) {
    if (kindOf(slot) !== kind) continue;
    const key = `${slot.start} ${locale === "bg" ? "до" : "to"} ${slot.end}`;
    byTime.set(key, [...(byTime.get(key) ?? []), slot.day]);
  }
  return [...byTime.entries()]
    .toSorted(([, a], [, b]) => a[0] - b[0])
    .map(([time, days]) => {
      const names = days.toSorted((a, b) => a - b).map((day, i) => (i === 0 || locale === "en" ? d.days[day] : d.days[day].toLowerCase()));
      return { kind, days: joinDays(names, locale), time };
    });
}
