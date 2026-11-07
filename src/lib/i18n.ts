import type { Locale } from "./site";
import type { ClassKind, Group, Weekday } from "@/content/schedule";

interface Dictionary {
  nav: {
    news: string;
  };
  cta: {
    freeClass: string;
    call: string;
    directions: string;
    seeSchedule: string;
    allNews: string;
  };
  next: {
    today: string;
    tomorrow: string;
  };
  days: Record<Weekday, string>;
  daysShort: Record<Weekday, string>;
  groups: Record<Group, string>;
  kinds: Record<ClassKind, { label: string; note?: string }>;
  rest: string;
  news: {
    minutes: (n: number) => string;
    published: string;
    category: string;
    empty: string;
  };
  notFound: { title: string; body: string; home: string };
}

const bg: Dictionary = {
  nav: {
    news: "Новини",
  },
  cta: {
    freeClass: "Запиши се безплатно",
    call: "Обади се",
    directions: "Упътване",
    seeSchedule: "Виж програмата",
    allNews: "Всички новини",
  },
  next: {
    today: "днес",
    tomorrow: "утре",
  },
  days: { 1: "Понеделник", 2: "Вторник", 3: "Сряда", 4: "Четвъртък", 5: "Петък", 6: "Събота", 7: "Неделя" },
  daysShort: { 1: "Пн", 2: "Вт", 3: "Ср", 4: "Чт", 5: "Пт", 6: "Сб", 7: "Нд" },
  groups: { kids: "Деца", adults: "Възрастни", mixed: "Смесена група" },
  kinds: {
    kids: { label: "Деца" },
    morning: { label: "Възрастни сутрин" },
    adults: { label: "Възрастни" },
    mixed: { label: "Смесена", note: "деца и възрастни заедно" },
  },
  rest: "Почивен ден",
  news: {
    minutes: (n) => `${n} мин четене`,
    published: "Публикувано",
    category: "Категория",
    empty: "Все още няма публикации.",
  },
  notFound: {
    title: "Тази страница я няма",
    body: "Може би е преместена. Започнете от началото или вижте програмата.",
    home: "Начало",
  },
};

const en: Dictionary = {
  nav: {
    news: "News",
  },
  cta: {
    freeClass: "Book your free class",
    call: "Call",
    directions: "Directions",
    seeSchedule: "See the schedule",
    allNews: "All news",
  },
  next: {
    today: "today",
    tomorrow: "tomorrow",
  },
  days: { 1: "Monday", 2: "Tuesday", 3: "Wednesday", 4: "Thursday", 5: "Friday", 6: "Saturday", 7: "Sunday" },
  daysShort: { 1: "Mon", 2: "Tue", 3: "Wed", 4: "Thu", 5: "Fri", 6: "Sat", 7: "Sun" },
  groups: { kids: "Kids", adults: "Adults", mixed: "Mixed class" },
  kinds: {
    kids: { label: "Kids" },
    morning: { label: "Adults morning" },
    adults: { label: "Adults" },
    mixed: { label: "Mixed class", note: "children and adults together" },
  },
  rest: "Rest day",
  news: {
    minutes: (n) => `${n} min read`,
    published: "Published",
    category: "Category",
    empty: "No posts yet.",
  },
  notFound: {
    title: "This page doesn't exist",
    body: "It may have moved. Start from the home page or check the schedule.",
    home: "Home",
  },
};

const dictionaries: Record<Locale, Dictionary> = { bg, en };

export function t(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
