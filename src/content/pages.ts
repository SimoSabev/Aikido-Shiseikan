import type { Locale } from "@/lib/site";

/**
 * Every public URL of the Wix site, kept 1:1 (same Cyrillic slugs, BG at the
 * root, EN under /en). Titles: Wix titles preserved where they existed; empty
 * Wix meta descriptions filled in (they were blank on most pages).
 * Source of truth: docs/wix-audit/pages.json + url-inventory.md.
 */
export type PageKind =
  | "home"
  | "schedule"
  | "course"
  | "news"
  | "category"
  | "sponsors"
  | "members"
  | "events"
  | "free-training"
  | "seminars"
  | "privacy"
  | "sensei"
  | "contacts";

interface PageMeta {
  title: string;
  description: string;
}

export interface PageDef {
  /** Decoded path without locale prefix, e.g. "/програма". */
  path: string;
  kind: PageKind;
  locales: readonly Locale[];
  meta: Partial<Record<Locale, PageMeta>>;
  /** Excluded from sitemap / marked noindex (Wix app shells with no content). */
  noindex?: boolean;
  /** Category slug for kind === "category". */
  category?: string;
}

const both: readonly Locale[] = ["bg", "en"];

export const pages: readonly PageDef[] = [
  {
    path: "/",
    kind: "home",
    locales: both,
    meta: {
      bg: {
        title: "Шисейкан Айкидо Доджо | Varna",
        description: "Тренировки по бойни изкуства във Варна с Aikidoshiseikan – развийте увереност и дисциплина.",
      },
      en: {
        title: "Shiseikan Aikido Dojo | Varna",
        description:
          "Aikido classes in Varna for beginners, children and adults. Build confidence and discipline — your first class is free.",
      },
    },
  },
  {
    path: "/програма",
    kind: "schedule",
    locales: both,
    meta: {
      bg: {
        title: "Програма | Aikidoshiseikan",
        description:
          "Седмична програма на Шисейкан Айкидо Доджо, Варна: тренировки за малки деца и възрастни — вторник, сряда, четвъртък, събота и неделя.",
      },
      en: {
        title: "Schedule | Aikidoshiseikan",
        description:
          "Weekly class schedule at Shiseikan Aikido Dojo, Varna: children's and adults' classes on Tuesday, Wednesday, Thursday, Saturday and Sunday.",
      },
    },
  },
  {
    path: "/курс",
    kind: "course",
    locales: both,
    meta: {
      bg: {
        title: "Начинаещи курс | Aikidoshiseikan",
        description:
          "Курс по айкидо за начинаещи във Варна — без опит и специална подготовка. Попълнете формуляра и ще се свържем с вас.",
      },
      en: {
        title: "Beginners course | Aikidoshiseikan",
        description:
          "Aikido beginners course in Varna — no experience or special fitness needed. Fill in the form and we will get back to you.",
      },
    },
  },
  {
    path: "/free-training",
    kind: "free-training",
    locales: both,
    meta: {
      bg: {
        title: "Безплатна тренировка | Aikidoshiseikan",
        description: "Запишете се за безплатна първа тренировка по айкидо в Шисейкан Айкидо Доджо, Варна.",
      },
      en: {
        title: "Free class | Aikidoshiseikan",
        description: "Book your free first aikido class at Shiseikan Aikido Dojo in Varna.",
      },
    },
  },
  {
    path: "/новини",
    kind: "news",
    locales: both,
    meta: {
      bg: {
        title: "Айкидо Варна Новини и Курсове | Aikidoshiseikan",
        description:
          "Новини, курсове и семинари на Шисейкан Айкидо Доджо във Варна — айкидо за всички възрасти, координация и вътрешен баланс.",
      },
      en: {
        title: "News | Aikidoshiseikan",
        description: "News, courses and seminars from Shiseikan Aikido Dojo in Varna.",
      },
    },
  },
  {
    path: "/новини/categories/seminari",
    kind: "category",
    category: "seminari",
    locales: ["bg"],
    meta: {
      bg: {
        title: "Семинари | Aikidoshiseikan",
        description: "Семинари по айкидо, организирани и посетени от Шисейкан Айкидо Доджо, Варна.",
      },
    },
  },
  {
    path: "/webinar-registration",
    kind: "seminars",
    locales: both,
    meta: {
      bg: {
        title: "Летен Айкидо Семинар във Варна | Бойни изкуства за самозащита в Шисейкан Дожо",
        description:
          "Присъединете се към нашия летен семинар в Шисейкан Дожо, Варна, и усъвършенствайте своите бойни изкуства за самозащита с най-добрите инструктори.",
      },
      en: {
        title: "Aikido Summer Seminar in Varna | Shiseikan Dojo",
        description:
          "Join our summer aikido seminar at Shiseikan Dojo, Varna, and train with world-class instructors from the Aikido World Alliance.",
      },
    },
  },
  {
    path: "/спонсори",
    kind: "sponsors",
    locales: both,
    meta: {
      bg: {
        title: "Партньори | Aikidoshiseikan",
        description: "Партньорите и спонсорите, които подкрепят Шисейкан Айкидо Доджо и нашите семинари.",
      },
      en: {
        title: "Partners | Aikidoshiseikan",
        description: "The partners and sponsors who support Shiseikan Aikido Dojo and our seminars.",
      },
    },
  },
  {
    path: "/членове",
    kind: "members",
    locales: both,
    meta: {
      bg: { title: "Членове | Aikidoshiseikan", description: "Зона за членове на Шисейкан Айкидо Доджо." },
      en: { title: "Members | Aikidoshiseikan", description: "Members area of Shiseikan Aikido Dojo." },
    },
  },
  {
    path: "/event-list",
    kind: "events",
    locales: both,
    meta: {
      bg: { title: "Събития | Aikidoshiseikan", description: "Предстоящи събития и семинари на Шисейкан Айкидо Доджо." },
      en: { title: "Events | Aikidoshiseikan", description: "Upcoming events and seminars at Shiseikan Aikido Dojo." },
    },
  },
  {
    path: "/events-page",
    kind: "events",
    locales: both,
    noindex: true,
    meta: {
      bg: { title: "Събития | Aikidoshiseikan", description: "Предстоящи събития и семинари на Шисейкан Айкидо Доджо." },
      en: { title: "Events Page | Aikidoshiseikan", description: "Upcoming events and seminars at Shiseikan Aikido Dojo." },
    },
  },
  // New pages (owner, 2026-11-07, design v25): not on Wix, so their meta is new, not Wix-derived.
  {
    path: "/сенсей",
    kind: "sensei",
    locales: both,
    meta: {
      bg: {
        title: "Сенсей и доджо | Aikidoshiseikan",
        description: "Сенсей Тодор Гетов, VI дан Айкикай, и Шисейкан Айкидо Доджо във Варна, член на Aikido World Alliance.",
      },
      en: {
        title: "Sensei and dojo | Aikidoshiseikan",
        description: "Sensei Todor Getov, 6th Dan Aikikai, and Shiseikan Aikido Dojo in Varna, a member of the Aikido World Alliance.",
      },
    },
  },
  {
    path: "/контакти",
    kind: "contacts",
    locales: both,
    meta: {
      bg: {
        title: "Контакти | Aikidoshiseikan",
        description: "Адрес, телефон и карта на залата на Шисейкан Айкидо Доджо във Варна. Елате на безплатна тренировка.",
      },
      en: {
        title: "Contacts | Aikidoshiseikan",
        description: "Address, phone and map of the Shiseikan Aikido Dojo hall in Varna. Come to a free class.",
      },
    },
  },
  {
    path: "/privacy-policy",
    kind: "privacy",
    locales: both,
    meta: {
      bg: {
        title: "Политика за поверителност | Aikidoshiseikan",
        description: "Как Шисейкан Айкидо Доджо обработва личните данни, изпратени чрез формулярите на сайта.",
      },
      en: {
        title: "Privacy policy | Aikidoshiseikan",
        description: "How Shiseikan Aikido Dojo handles personal data sent through the website forms.",
      },
    },
  },
];

export function findPage(path: string, locale: Locale): PageDef | undefined {
  return pages.find((p) => p.path === path && p.locales.includes(locale));
}
