import type { Locale } from "@/lib/site";
import type { LandingGroup } from "./landing";
import type { ClassKind } from "./schedule";

/**
 * The Програма page (design v25, concept 25 `programa.html`). BG is the concept's copy, EN its
 * mirror. Times are not written here: they come from src/content/schedule.ts.
 */

/** The filter buttons: "adults" shows the morning class too, as in the concept. */
export type ScheduleFilter = "all" | ClassKind;

export const FILTER_KINDS: Record<ScheduleFilter, readonly ClassKind[]> = {
  all: ["kids", "adults", "morning", "mixed"],
  kids: ["kids"],
  adults: ["adults", "morning"],
  morning: ["morning"],
  mixed: ["mixed"],
};

export interface SchedulePageCopy {
  title: string;
  crumb: string;
  lead: string;
  /** the week's heading, read by screen readers only; it differs from the title, so the two landmarks keep their own names */
  weekTitle: string;
  filterLabel: string;
  all: string;
  /** "Показани: 3 тренировки" */
  shown: (n: number) => string;
  note: string;
  /** the label on the morning line of the adults card */
  morning: string;
  /** the link under each group card (the cards themselves are landingCopy.groups): "Изберете група Деца" */
  groupLinks: Record<LandingGroup["kind"], string>;
}

const bg: SchedulePageCopy = {
  title: "Седмична програма",
  crumb: "Програма",
  lead: "Всяка тренировка е един час. Понеделник и петък няма тренировки.",
  weekTitle: "Тренировки по дни",
  filterLabel: "Покажете:",
  all: "Всички",
  shown: (n) => `Показани: ${n} ${n === 1 ? "тренировка" : "тренировки"}`,
  note: "Натиснете час, за да го отбележите в заявката.",
  morning: "Сутрин",
  groupLinks: { kids: "Изберете група Деца", adults: "Изберете група Възрастни", mixed: "Изберете смесената група" },
};

const en: SchedulePageCopy = {
  title: "Weekly schedule",
  crumb: "Schedule",
  lead: "Every class lasts one hour. There are no classes on Mondays or Fridays.",
  weekTitle: "Classes by day",
  filterLabel: "Show:",
  all: "All",
  shown: (n) => `Showing ${n} ${n === 1 ? "class" : "classes"}`,
  note: "Tap a class to mark it in your request.",
  morning: "Morning",
  groupLinks: { kids: "Choose the Kids group", adults: "Choose the Adults group", mixed: "Choose the Mixed class" },
};

export const schedulePageCopy: Record<Locale, SchedulePageCopy> = { bg, en };
