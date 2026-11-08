import type { Locale } from "@/lib/site";
import type { ClassKind } from "./schedule";

export interface WeekCopy {
  /** the four class kinds, the one label each wherever a class is named (owner: Деца, Възрастни, Възрастни сутрин, Смесена) */
  kinds: Record<ClassKind, string>;
  rest: string;
  /** mid-sentence ("днес, 19:00, Деца"); the week's day label shows it with a capital */
  today: string;
  tomorrow: string;
  next: string;
  /** a class cancelled on its date in the coming week (the admin's "Отменени тренировки") */
  off: string;
  to: string;
  pick: string;
}

/** The words of the timetable: the week cards, the hall's week, the hero's next class and the form's class picker. */
export const weekCopy: Record<Locale, WeekCopy> = {
  bg: {
    kinds: { kids: "Деца", adults: "Възрастни", morning: "Възрастни сутрин", mixed: "Смесена" },
    rest: "почивен ден",
    today: "днес",
    tomorrow: "утре",
    next: "Следваща",
    off: "Отменена",
    to: "до",
    pick: "Изберете",
  },
  en: {
    kinds: { kids: "Kids", adults: "Adults", morning: "Adults (morning)", mixed: "Mixed class" },
    rest: "rest day",
    today: "today",
    tomorrow: "tomorrow",
    next: "Next",
    off: "Cancelled",
    to: "to",
    pick: "Choose",
  },
};
