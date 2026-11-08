import type { Locale } from "@/lib/site";

/**
 * The landing (design v25, concept 25 „Плоскости в движение“, owner 2026-11-07). BG is the
 * concept's copy; EN is its mirror. Facts are the sourced ones (dojo/people.md: VI Dan Aikikai,
 * aikido since 1990, AWA member). No prices, ages, counts or reviews.
 */

export interface LandingGroup {
  kind: "kids" | "adults" | "mixed";
  title: string;
  text: string;
  /** read after the link text, for screen readers: "за група Деца" */
  linkSr: string;
  photo: { src: string; width: number; height: number; alt: string; position: string };
}

export interface LandingStep {
  title: string;
  text: string;
}

export interface LandingTeaser {
  path: string;
  title: string;
  /** null: the newest real post fills it (src/lib/posts.ts) */
  text: string | null;
  link: string;
}

export interface LandingCopy {
  hero: {
    kicker: string;
    /** the big word, drawn letter by letter */
    word: string;
    rest: string;
    offer: string;
    photoAlt: string;
    nextLabel: string;
    nextPick: string;
    /** the Sunday class named with who trains in it, in the hero next-class line only */
    nextMixed: string;
    kit: string;
    credentials: string;
  };
  week: { title: string; note: string; link: string };
  groupsTitle: string;
  groupsLink: string;
  groups: readonly LandingGroup[];
  startTitle: string;
  steps: readonly LandingStep[];
  moreTitle: string;
  teasers: readonly LandingTeaser[];
  band: readonly string[];
}

const PHOTO = {
  kids: { src: "/media/v25/photos/kids-class-hall.webp", width: 1800, height: 1350, position: "60% 60%" },
  adults: { src: "/media/v25/photos/adults-wrist-grab.webp", width: 1800, height: 1198, position: "55% 50%" },
  mixed: { src: "/media/v25/photos/kids-class-wide.webp", width: 1800, height: 1350, position: "55% 70%" },
} as const;

export const HERO_PHOTO = { src: "/media/v25/photos/hero-throw-dark.webp", width: 2200, height: 1237 } as const;

const bg: LandingCopy = {
  hero: {
    kicker: "Шисейкан Айкидо Доджо, Варна",
    word: "Айкидо",
    rest: "във Варна, при Сенсей Тодор Гетов.",
    offer: "За деца и възрастни, без опит и без специална подготовка.",
    photoAlt: "Хвърляне в айкидо пред калиграфията „Айкидо“ в Шисейкан Айкидо Доджо, Варна",
    nextLabel: "Следваща тренировка:",
    nextPick: "Изберете",
    nextMixed: "Смесена (деца и възрастни)",
    // OWNER-CONFIRM (Q7): "кимоно не е нужно" is migration-team copy, not from Wix.
    kit: "Елате със спортен екип. Кимоно не е нужно.",
    credentials: "VI\u00a0дан Айкикай, практикува айкидо от 1990\u00a0г. Шисейкан е част от Aikido World Alliance.",
  },
  week: {
    title: "Седмична програма",
    note: "Всяка тренировка е един час. Понеделник и петък няма тренировки.",
    link: "Цялата програма",
  },
  groupsTitle: "За деца и за възрастни",
  groupsLink: "Вижте програмата",
  groups: [
    {
      kind: "kids",
      title: "Деца",
      // OWNER-CONFIRM (Q12): the kids' age range; the 2025 post said 6 to 12 for that group only.
      text: "Координация, дисциплина и самообладание в активна и забавна среда. Попитайте ни по телефона за възрастта на детето.",
      linkSr: " за група Деца",
      photo: { ...PHOTO.kids, alt: "Детска група тренира в голямата светла зала" },
    },
    {
      kind: "adults",
      title: "Възрастни",
      text: "Сутрешни, вечерни и уикенд тренировки. Не са нужни опит и специална подготовка.",
      linkSr: " за група Възрастни",
      photo: { ...PHOTO.adults, alt: "Двама практикуващи упражняват хват за китка" },
    },
    {
      kind: "mixed",
      title: "Смесена",
      text: "В неделя от 10:00 децата и възрастните тренират заедно.",
      linkSr: " за група Смесена",
      photo: { ...PHOTO.mixed, alt: "Деца се покланят в голямата зала" },
    },
  ],
  startTitle: "Как започвате",
  steps: [
    { title: "Оставяте име и телефон.", text: "Във формуляра или по телефона. Ако искате, отбелязвате и час от програмата." },
    // OWNER-CONFIRM (Q34, Q54): who calls and how soon is not confirmed; no name, no deadline.
    { title: "Обаждаме ви се.", text: "Уточняваме удобен ден и група." },
    { title: "Идвате в залата.", text: "Със спортен екип. Кимоно не е нужно за първата тренировка." },
    // OWNER-CONFIRM (Q1): "продължавате в група" is migration-team copy.
    { title: "Решавате след тренировката.", text: "Ако ви хареса, продължавате в група." },
  ],
  moreTitle: "Още за доджото",
  teasers: [
    {
      path: "/курс",
      title: "Курс за начинаещи",
      text: "За жени и мъже без опит в айкидо. Не изисква специални физически способности.",
      link: "Към курса",
    },
    { path: "/сенсей", title: "Сенсей Тодор Гетов", text: "Основател и главен инструктор на Шисейкан Айкидо Доджо.", link: "Сенсей и доджо" },
    { path: "/новини", title: "Новини и семинари", text: null, link: "Всички новини" },
  ],
  band: ["Ще се видим", "на татамито!"],
};

const en: LandingCopy = {
  hero: {
    kicker: "Shiseikan Aikido Dojo, Varna",
    word: "Aikido",
    rest: "in Varna, with Sensei Todor Getov.",
    offer: "For kids and adults, with no experience and no special fitness needed.",
    photoAlt: "An aikido throw in front of the “Aikido” calligraphy at Shiseikan Aikido Dojo, Varna",
    nextLabel: "Next class:",
    nextPick: "Choose",
    nextMixed: "Mixed class (kids and adults)",
    kit: "Come in sportswear. No keikogi (training uniform) needed.",
    credentials: "Sensei Getov: 6th Dan Aikikai, training in aikido since 1990. Shiseikan is part of the Aikido World Alliance.",
  },
  week: {
    title: "Weekly schedule",
    note: "Every class lasts one hour. There are no classes on Mondays or Fridays.",
    link: "Full schedule",
  },
  groupsTitle: "For kids and for adults",
  groupsLink: "See the schedule",
  groups: [
    {
      kind: "kids",
      title: "Kids",
      text: "Coordination, discipline and self-control in an active and fun setting. Ask us by phone about your child’s age.",
      linkSr: " for the Kids group",
      photo: { ...PHOTO.kids, alt: "A kids’ group training in the large bright hall" },
    },
    {
      kind: "adults",
      title: "Adults",
      text: "Morning, evening and weekend classes. No experience or special preparation needed.",
      linkSr: " for the Adults group",
      photo: { ...PHOTO.adults, alt: "Two people practising a wrist grab" },
    },
    {
      kind: "mixed",
      title: "Mixed class",
      text: "On Sunday at 10:00 kids and adults train together.",
      linkSr: " for the Mixed class",
      photo: { ...PHOTO.mixed, alt: "Kids bowing in the large hall" },
    },
  ],
  startTitle: "How to start",
  steps: [
    { title: "Leave your name and phone number.", text: "In the form or by phone. If you like, you can also pick a class from the schedule." },
    { title: "We call you.", text: "We agree on a convenient day and group." },
    { title: "Come to the dojo.", text: "In sportswear. You do not need a keikogi (training uniform) for the first class." },
    { title: "Decide after the class.", text: "If you like it, join a regular group." },
  ],
  moreTitle: "More about the dojo",
  teasers: [
    {
      path: "/курс",
      title: "Beginners’ course",
      text: "For women and men with no aikido experience. No special physical ability required.",
      link: "To the course",
    },
    { path: "/сенсей", title: "Sensei Todor Getov", text: "Founder and head instructor of Shiseikan Aikido Dojo.", link: "Sensei and dojo" },
    { path: "/новини", title: "News and seminars", text: null, link: "All news" },
  ],
  band: ["See you", "on the tatami!"],
};

export const landingCopy: Record<Locale, LandingCopy> = { bg, en };
