import type { Locale } from "./site";
import type { ClassKind, Group, Weekday } from "@/content/schedule";

interface Dictionary {
  skip: string;
  nav: {
    schedule: string;
    course: string;
    news: string;
    sponsors: string;
    members: string;
    contact: string;
    menu: string;
    close: string;
  };
  cta: {
    freeClass: string;
    call: string;
    reassure: string;
    directions: string;
    seeSchedule: string;
    allNews: string;
  };
  next: {
    label: string;
    today: string;
    tomorrow: string;
  };
  days: Record<Weekday, string>;
  groups: Record<Group, string>;
  kinds: Record<ClassKind, { label: string }>;
  rest: string;
  footer: {
    explore: string;
    privacy: string;
    rights: string;
  };
  news: {
    minutes: (n: number) => string;
    published: string;
    empty: string;
  };
  notFound: { title: string; body: string; home: string };
}

const bg: Dictionary = {
  skip: "Към съдържанието",
  nav: {
    schedule: "Програма",
    course: "Курс за начинаещи",
    news: "Новини",
    sponsors: "Спонсори",
    members: "Членове",
    contact: "Контакти",
    menu: "Меню",
    close: "Затвори",
  },
  cta: {
    freeClass: "Запиши се безплатно",
    call: "Обади се",
    reassure: "Без опит, с удобни дрехи, кимоно не е нужно",
    directions: "Упътване",
    seeSchedule: "Виж програмата",
    allNews: "Всички новини",
  },
  next: {
    label: "Следваща тренировка",
    today: "днес",
    tomorrow: "утре",
  },
  days: { 1: "Понеделник", 2: "Вторник", 3: "Сряда", 4: "Четвъртък", 5: "Петък", 6: "Събота", 7: "Неделя" },
  groups: { kids: "Малки деца", adults: "Възрастни", family: "Малки деца и възрастни" },
  kinds: {
    kids: { label: "Малки деца" },
    morning: { label: "Възрастни сутрин" },
    adults: { label: "Възрастни" },
    family: { label: "Деца и възрастни заедно" },
  },
  rest: "Почивен ден",
  footer: {
    explore: "Разгледайте",
    privacy: "Политика за поверителност",
    rights: "Всички права запазени.",
  },
  news: {
    minutes: (n) => `${n} мин четене`,
    published: "Публикувано",
    empty: "Все още няма публикации.",
  },
  notFound: {
    title: "Тази страница я няма",
    body: "Може би е преместена. Започнете от началото или вижте програмата.",
    home: "Начало",
  },
};

const en: Dictionary = {
  skip: "Skip to content",
  nav: {
    schedule: "Schedule",
    course: "Beginners course",
    news: "News",
    sponsors: "Sponsors",
    members: "Members",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
  },
  cta: {
    freeClass: "Book your free class",
    call: "Call",
    reassure: "No experience, comfortable clothes, no uniform needed",
    directions: "Directions",
    seeSchedule: "See the schedule",
    allNews: "All news",
  },
  next: {
    label: "Next class",
    today: "today",
    tomorrow: "tomorrow",
  },
  days: { 1: "Monday", 2: "Tuesday", 3: "Wednesday", 4: "Thursday", 5: "Friday", 6: "Saturday", 7: "Sunday" },
  groups: { kids: "Young children", adults: "Adults", family: "Children & adults" },
  kinds: {
    kids: { label: "Young children" },
    morning: { label: "Adults, morning" },
    adults: { label: "Adults" },
    family: { label: "Children & adults together" },
  },
  rest: "Rest day",
  footer: {
    explore: "Explore",
    privacy: "Privacy policy",
    rights: "All rights reserved.",
  },
  news: {
    minutes: (n) => `${n} min read`,
    published: "Published",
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
