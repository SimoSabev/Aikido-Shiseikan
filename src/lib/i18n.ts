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
    language: string;
  };
  cta: {
    freeClass: string;
    freeClassShort: string;
    call: string;
    reassure: string;
    directions: string;
    seeSchedule: string;
    readMore: string;
    allNews: string;
    back: string;
  };
  next: {
    label: string;
    now: string;
    today: string;
    tomorrow: string;
  };
  days: Record<Weekday, string>;
  daysShort: Record<Weekday, string>;
  groups: Record<Group, string>;
  kinds: Record<ClassKind, { label: string; hint: string }>;
  morning: string;
  rest: string;
  footer: {
    /** The dojo's own harmony / no-competition wording (from the Wix home page). */
    statement: string;
    explore: string;
    privacy: string;
    rights: string;
  };
  news: {
    minutes: (n: number) => string;
    published: string;
    category: string;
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
    language: "Език",
  },
  cta: {
    freeClass: "Запиши се безплатно",
    freeClassShort: "Безплатна тренировка",
    call: "Обади се",
    reassure: "Без опит, с удобни дрехи, кимоно не е нужно",
    directions: "Упътване",
    seeSchedule: "Виж програмата",
    readMore: "Прочети",
    allNews: "Всички новини",
    back: "Назад",
  },
  next: {
    label: "Следваща тренировка",
    now: "Сега тече",
    today: "днес",
    tomorrow: "утре",
  },
  days: { 1: "Понеделник", 2: "Вторник", 3: "Сряда", 4: "Четвъртък", 5: "Петък", 6: "Събота", 7: "Неделя" },
  daysShort: { 1: "Пн", 2: "Вт", 3: "Ср", 4: "Чт", 5: "Пт", 6: "Сб", 7: "Нд" },
  groups: { kids: "Малки деца", adults: "Възрастни", family: "Малки деца и възрастни" },
  kinds: {
    kids: { label: "Малки деца", hint: "вторник и четвъртък вечер" },
    morning: { label: "Възрастни сутрин", hint: "преди работа, 7:00" },
    adults: { label: "Възрастни", hint: "вечер и събота" },
    family: { label: "Деца и възрастни заедно", hint: "неделя сутрин" },
  },
  morning: "сутрин",
  rest: "Почивен ден",
  footer: {
    statement: "Обучението в айкидо не акцентува към боя и състезателния принцип.",
    explore: "Разгледайте",
    privacy: "Политика за поверителност",
    rights: "Всички права запазени.",
  },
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
    language: "Language",
  },
  cta: {
    freeClass: "Book your free class",
    freeClassShort: "Free class",
    call: "Call",
    reassure: "No experience, comfortable clothes, no uniform needed",
    directions: "Directions",
    seeSchedule: "See the schedule",
    readMore: "Read",
    allNews: "All news",
    back: "Back",
  },
  next: {
    label: "Next class",
    now: "On now",
    today: "today",
    tomorrow: "tomorrow",
  },
  days: { 1: "Monday", 2: "Tuesday", 3: "Wednesday", 4: "Thursday", 5: "Friday", 6: "Saturday", 7: "Sunday" },
  daysShort: { 1: "Mon", 2: "Tue", 3: "Wed", 4: "Thu", 5: "Fri", 6: "Sat", 7: "Sun" },
  groups: { kids: "Young children", adults: "Adults", family: "Children & adults" },
  kinds: {
    kids: { label: "Young children", hint: "Tuesday & Thursday evening" },
    morning: { label: "Adults, morning", hint: "before work, 7:00" },
    adults: { label: "Adults", hint: "evenings & Saturday" },
    family: { label: "Children & adults together", hint: "Sunday morning" },
  },
  morning: "morning",
  rest: "Rest day",
  footer: {
    statement: "Aikido training does not emphasise fighting or competition.",
    explore: "Explore",
    privacy: "Privacy policy",
    rights: "All rights reserved.",
  },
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
