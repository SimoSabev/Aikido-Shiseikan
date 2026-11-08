import type { Locale } from "./site";
import type { Weekday } from "@/content/schedule";

interface Dictionary {
  cta: {
    freeClass: string;
    seeSchedule: string;
  };
  days: Record<Weekday, string>;
  daysShort: Record<Weekday, string>;
  /** the 404 page: `documentTitle` is its <title> */
  notFound: { title: string; documentTitle: string; body: string; home: string };
  /** a page that failed to render (error.tsx, global-error.tsx): `retry` is the button */
  error: { title: string; documentTitle: string; body: string; retry: string; call: string };
}

const bg: Dictionary = {
  cta: {
    freeClass: "Запиши се безплатно",
    seeSchedule: "Вижте програмата",
  },
  days: { 1: "Понеделник", 2: "Вторник", 3: "Сряда", 4: "Четвъртък", 5: "Петък", 6: "Събота", 7: "Неделя" },
  daysShort: { 1: "Пн", 2: "Вт", 3: "Ср", 4: "Чт", 5: "Пт", 6: "Сб", 7: "Нд" },
  notFound: {
    title: "Тази страница я няма",
    documentTitle: "Тази страница я няма | Aikidoshiseikan",
    body: "Може би е преместена. Започнете от началото или вижте програмата.",
    home: "Начало",
  },
  error: {
    title: "Нещо се обърка",
    documentTitle: "Нещо се обърка | Aikidoshiseikan",
    body: "Страницата не се зареди. Опитайте отново или ни се обадете.",
    retry: "Опитайте отново",
    call: "Обадете се:",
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
    documentTitle: "This page doesn’t exist | Aikidoshiseikan",
    body: "It may have moved. Start from the home page or check the schedule.",
    home: "Home",
  },
  error: {
    title: "Something went wrong",
    documentTitle: "Something went wrong | Aikidoshiseikan",
    body: "The page did not load. Try again, or give us a call.",
    retry: "Try again",
    call: "Call:",
  },
};

const dictionaries: Record<Locale, Dictionary> = { bg, en };

export function t(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
