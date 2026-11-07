import type { Locale } from "./site";
import type { Weekday } from "@/content/schedule";

interface Dictionary {
  cta: {
    freeClass: string;
    seeSchedule: string;
  };
  days: Record<Weekday, string>;
  daysShort: Record<Weekday, string>;
  notFound: { title: string; body: string; home: string };
}

const bg: Dictionary = {
  cta: {
    freeClass: "Запиши се безплатно",
    seeSchedule: "Виж програмата",
  },
  days: { 1: "Понеделник", 2: "Вторник", 3: "Сряда", 4: "Четвъртък", 5: "Петък", 6: "Събота", 7: "Неделя" },
  daysShort: { 1: "Пн", 2: "Вт", 3: "Ср", 4: "Чт", 5: "Пт", 6: "Сб", 7: "Нд" },
  notFound: {
    title: "Тази страница я няма",
    body: "Може би е преместена. Започнете от началото или вижте програмата.",
    home: "Начало",
  },
};

const en: Dictionary = {
  cta: {
    freeClass: "Book your free class",
    seeSchedule: "See the schedule",
  },
  days: { 1: "Monday", 2: "Tuesday", 3: "Wednesday", 4: "Thursday", 5: "Friday", 6: "Saturday", 7: "Sunday" },
  daysShort: { 1: "Mon", 2: "Tue", 3: "Wed", 4: "Thu", 5: "Fri", 6: "Sat", 7: "Sun" },
  notFound: {
    title: "This page doesn’t exist",
    body: "It may have moved. Start from the home page or check the schedule.",
    home: "Home",
  },
};

const dictionaries: Record<Locale, Dictionary> = { bg, en };

export function t(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
