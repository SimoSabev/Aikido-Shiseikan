import type { Locale } from "@/lib/site";

/**
 * /контакти (design v25, concept 25 kontakti.html): the hall section and the supporters.
 * BG is the concept's copy; EN is its mirror. Address, phone and email come from src/lib/site.ts,
 * the classes from src/content/schedule.ts.
 */
export interface ContactsCopy {
  title: string;
  lead: string;
  hallTitle: string;
  live: { today: string; next: string; now: string };
  photos: { hall: string; kids: string };
  labels: { address: string; phone: string; email: string };
  floor: { number: string; word: string };
  toMap: string;
  hoursTitle: string;
  hourNote: string;
  fullSchedule: string;
  map: { show: string; loading: string; loaded: string; note: string; frameTitle: string; google: string };
  newWindow: string;
  partnersTitle: string;
  partnersSide: string;
}

const bg: ContactsCopy = {
  title: "Контакти",
  lead: "Елате в залата или ни се обадете.",
  hallTitle: "Залата",
  live: { today: "Днес в залата", next: "Следваща тренировка", now: "в момента" },
  photos: {
    hall: "Слънчевата зала на доджото с татами",
    kids: "Детска група на татамито в просторна зала с големи прозорци",
  },
  labels: { address: "Адрес", phone: "Телефон", email: "Имейл" },
  floor: { number: "4", word: "етаж" },
  toMap: "Вижте на картата",
  hoursTitle: "Часове",
  hourNote: "Всяка тренировка е един час.",
  fullSchedule: "Цялата програма",
  map: {
    show: "Покажете картата",
    loading: "Картата се зарежда…",
    loaded: "Картата е заредена",
    note: "Картата идва от OpenStreetMap и се зарежда едва когато я поискате.",
    frameTitle: "Карта на района около залата, OpenStreetMap",
    google: "Отворете в Google Maps",
  },
  newWindow: " (нов прозорец)",
  partnersTitle: "Подкрепят ни",
  partnersSide: "Благодарим на фирмите, които подкрепят доджото.",
};

const en: ContactsCopy = {
  title: "Contacts",
  lead: "Come to the hall or give us a call.",
  hallTitle: "The hall",
  live: { today: "In the hall today", next: "Next class", now: "now on" },
  photos: {
    hall: "The sunlit dojo hall with tatami",
    kids: "A kids' group on the tatami in a spacious hall with large windows",
  },
  labels: { address: "Address", phone: "Phone", email: "Email" },
  floor: { number: "4th", word: "floor" },
  toMap: "See it on the map",
  hoursTitle: "Class times",
  hourNote: "Every class is one hour.",
  fullSchedule: "Full schedule",
  map: {
    show: "Show the map",
    loading: "Loading the map…",
    loaded: "Map loaded",
    note: "The map comes from OpenStreetMap and loads only when you ask for it.",
    frameTitle: "Map of the area around the hall, OpenStreetMap",
    google: "Open in Google Maps",
  },
  newWindow: " (opens in a new window)",
  partnersTitle: "Our supporters",
  partnersSide: "Thank you to the companies that support the dojo.",
};

export const contactsCopy: Record<Locale, ContactsCopy> = { bg, en };

export const HALL_PHOTOS = {
  hall: { src: "/media/v25/photos/dojo-hall-warm-2.webp", width: 1600, height: 722 },
  kids: { src: "/media/v25/photos/kids-class-hall.webp", width: 1800, height: 1350 },
} as const;
