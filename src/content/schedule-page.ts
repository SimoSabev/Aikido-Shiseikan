import type { Locale } from "@/lib/site";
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

export interface ScheduleGroup {
  kind: "kids" | "adults" | "mixed";
  /** the full link text: "Изберете група Деца" */
  link: string;
  photo: { src: string; width: number; height: number; alt: string; position: string };
}

export interface SchedulePageCopy {
  title: string;
  crumb: string;
  lead: string;
  weekLabel: string;
  filterLabel: string;
  all: string;
  /** "Показани: 3 тренировки" */
  shown: (n: number) => string;
  note: string;
  /** the label on the morning line of the adults card */
  morning: string;
  groups: readonly ScheduleGroup[];
}

const PHOTO = {
  // dojo/photos.md marks kids-seiza-row USE-GALLERY-ONLY, so the kids card uses kids-ukemi-help, as the home page does.
  kids: { src: "/media/v25/photos/kids-ukemi-help.webp", width: 1800, height: 1350, position: "55% 40%" },
  adults: { src: "/media/v25/photos/adults-hakama-throw.webp", width: 1800, height: 1198, position: "34% 55%" },
  mixed: { src: "/media/v25/photos/kids-class-wide.webp", width: 1800, height: 1350, position: "55% 70%" },
} as const;

const bg: SchedulePageCopy = {
  title: "Седмична програма",
  crumb: "Програма",
  lead: "Всяка тренировка е един час. Понеделник и петък няма тренировки.",
  weekLabel: "Тренировки по дни",
  filterLabel: "Покажи:",
  all: "Всички",
  shown: (n) => `Показани: ${n} ${n === 1 ? "тренировка" : "тренировки"}`,
  note: "Натиснете час, за да го отбележите в заявката.",
  morning: "Сутрин",
  groups: [
    { kind: "kids", link: "Изберете група Деца", photo: { ...PHOTO.kids, alt: "Тийнейджър помага на дете при падане на татамито" } },
    {
      kind: "adults",
      link: "Изберете група Възрастни",
      photo: { ...PHOTO.adults, alt: "Хвърляне в хакама на татамито в залата на доджото" },
    },
    { kind: "mixed", link: "Изберете смесената група", photo: { ...PHOTO.mixed, alt: "Деца се покланят в голямата зала" } },
  ],
};

const en: SchedulePageCopy = {
  title: "Weekly schedule",
  crumb: "Schedule",
  lead: "Every class lasts one hour. There are no classes on Monday and Friday.",
  weekLabel: "Classes by day",
  filterLabel: "Show:",
  all: "All",
  shown: (n) => `Showing ${n} ${n === 1 ? "class" : "classes"}`,
  note: "Tap a class to mark it in your request.",
  morning: "Morning",
  groups: [
    { kind: "kids", link: "Choose the Kids group", photo: { ...PHOTO.kids, alt: "A teenager helps a child with a fall on the tatami" } },
    { kind: "adults", link: "Choose the Adults group", photo: { ...PHOTO.adults, alt: "A throw in hakama on the tatami in the dojo hall" } },
    { kind: "mixed", link: "Choose the Mixed class", photo: { ...PHOTO.mixed, alt: "Kids bowing in the large hall" } },
  ],
};

export const schedulePageCopy: Record<Locale, SchedulePageCopy> = { bg, en };
