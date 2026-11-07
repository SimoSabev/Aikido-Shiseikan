import type { Locale } from "@/lib/site";

/**
 * The shell's words (design v25): the header nav, the menu panel on narrow screens and the footer.
 * Paths are locale-free; components prefix /en with localePath(). BG from concept 25, EN its mirror.
 */
export interface NavItem {
  path: string;
  label: string;
}

export interface ShellCopy {
  skip: string;
  homeLabel: string;
  /** the first step of the path above every page title */
  crumbHome: string;
  /** the name of that path, for screen readers */
  crumbLabel: string;
  navLabel: string;
  menuLabel: string;
  menuButton: string;
  pagesLabel: string;
  /** the header nav: five links */
  nav: readonly NavItem[];
  /** the menu panel and the footer list: every main page */
  all: readonly NavItem[];
  /** beside every sign-up button (the .go unit) */
  freeOffer: string;
  callLong: string;
  members: string;
  privacy: string;
  /** the visible names of the dojo's profiles in src/lib/site.ts `socialLinks` */
  social: Record<"Facebook" | "Instagram", string>;
  /** read after a link that opens a new window */
  newWindow: string;
  awa: string;
  /** the language switch, read out in the other language */
  langLabel: string;
}

const bg: ShellCopy = {
  skip: "Към съдържанието",
  homeLabel: "Шисейкан Айкидо Доджо, начало",
  crumbHome: "Начало",
  crumbLabel: "Пътека",
  navLabel: "Основна навигация",
  menuLabel: "Меню",
  menuButton: "Меню",
  pagesLabel: "Страници",
  nav: [
    { path: "/програма", label: "Програма" },
    { path: "/курс", label: "Курс" },
    { path: "/сенсей", label: "Сенсей и доджо" },
    { path: "/новини", label: "Новини" },
    { path: "/контакти", label: "Контакти" },
  ],
  all: [
    { path: "/", label: "Начало" },
    { path: "/програма", label: "Програма" },
    { path: "/курс", label: "Курс за начинаещи" },
    { path: "/free-training", label: "Безплатна тренировка" },
    { path: "/сенсей", label: "Сенсей и доджо" },
    { path: "/новини", label: "Новини и семинари" },
    { path: "/контакти", label: "Контакти" },
  ],
  freeOffer: "Първата тренировка е безплатна.",
  callLong: "Обадете се:",
  members: "За членовете",
  privacy: "Поверителност",
  social: { Facebook: "Facebook група", Instagram: "Instagram" },
  newWindow: " (нов прозорец)",
  awa: "Част от Aikido World Alliance.",
  langLabel: "EN, English version",
};

const en: ShellCopy = {
  skip: "Skip to content",
  homeLabel: "Shiseikan Aikido Dojo, home",
  crumbHome: "Home",
  crumbLabel: "Breadcrumb",
  navLabel: "Main navigation",
  menuLabel: "Menu",
  menuButton: "Menu",
  pagesLabel: "Pages",
  nav: [
    { path: "/програма", label: "Schedule" },
    { path: "/курс", label: "Course" },
    { path: "/сенсей", label: "Sensei and dojo" },
    { path: "/новини", label: "News" },
    { path: "/контакти", label: "Contacts" },
  ],
  all: [
    { path: "/", label: "Home" },
    { path: "/програма", label: "Schedule" },
    { path: "/курс", label: "Beginners’ course" },
    { path: "/free-training", label: "Free class" },
    { path: "/сенсей", label: "Sensei and dojo" },
    { path: "/новини", label: "News and seminars" },
    { path: "/контакти", label: "Contacts" },
  ],
  freeOffer: "Your first class is free.",
  callLong: "Call:",
  members: "For members",
  privacy: "Privacy",
  social: { Facebook: "Facebook group", Instagram: "Instagram" },
  newWindow: " (opens in a new window)",
  awa: "Part of the Aikido World Alliance.",
  langLabel: "BG, Българска версия",
};

export const shellCopy: Record<Locale, ShellCopy> = { bg, en };
