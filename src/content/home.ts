import type { Locale } from "@/lib/site";
import type { PhotoKey } from "./photos";
import type { ClassKind } from "./schedule";

/**
 * Home page copy. Every line is either carried over from the Wix home page,
 * confirmed in dojo/ or already shipped migration copy; anything softer carries
 * an OWNER-CONFIRM comment and conservative wording. No prices, ages, counts,
 * reviews, ranks beyond the sourced ones, and no "30" / "35" / "1995" claims
 * (Q43, Q44 are open). EN mirrors BG.
 */

export interface Audience {
  id: string;
  title: string;
  kinds: readonly ClassKind[];
  sentence: string;
}

export interface FirstClassStep {
  title: string;
  text: string;
  photo: PhotoKey;
  /** object-position utility. */
  focus: string;
  alt: string;
}

export interface HomeContent {
  hero: { kicker: string; lines: readonly string[]; sub: string; phoneLead: string; slotsLabel: string; photoAlt: string };
  scheduleTitle: string;
  scheduleLead: string;
  whoLabel: string;
  audiences: readonly Audience[];
  firstTitle: string;
  firstLead: string;
  steps: readonly FirstClassStep[];
  path: { title: string; statement: string; intro: string };
  instructor: { name: string; rank: string; text: readonly string[]; photoAlt: string };
  faqTitle: string;
  signUp: { title: string; text: string; callLead: string; objections: readonly string[] };
  newsTitle: string;
  galleryTitle: string;
}

const bg: HomeContent = {
  hero: {
    kicker: "Шисейкан Айкидо Доджо, Варна",
    lines: ["Първата", "тренировка", "е безплатна"],
    // OWNER-CONFIRM (Q7): "удобен спортен екип, кимоно не е нужно" is shipped migration copy, not from Wix.
    sub: "Без опит, с удобен спортен екип. Деца и възрастни тренират със Сенсей Тодор Гетов, VI дан Айкикай.",
    phoneLead: "или се обадете на",
    slotsLabel: "Най-близки тренировки",
    photoAlt: "Хвърляне в айкидо пред калиграфията „Айкидо“ в залата на доджото",
  },
  scheduleTitle: "Седмична програма",
  scheduleLead: "Занимания за малки и големи, в удобни часове сутрин, вечер и през уикендите. Изберете час и формулярът се попълва сам.",
  whoLabel: "Кой тренира при нас",
  audiences: [
    {
      id: "deca",
      title: "Деца",
      kinds: ["kids"],
      sentence: "Координация, дисциплина и самообладание за малките деца.",
    },
    {
      id: "vazrastni",
      title: "Възрастни",
      kinds: ["morning", "adults"],
      sentence: "Сутрешни, вечерни и уикенд тренировки за поддържане на форма и техника.",
    },
    {
      id: "semeyno",
      title: "Семейно",
      kinds: ["family"],
      sentence: "В неделя от 10:00 малките деца тренират заедно с възрастните.",
    },
  ],
  firstTitle: "Вашата първа тренировка",
  firstLead: "Не са нужни опит и специална подготовка. Ето как започвате.",
  steps: [
    {
      title: "Запишете се",
      text: "Оставете име и телефон и ще ви се обадим, за да изберем удобен ден.",
      photo: "dojo-hall-warm-1",
      focus: "object-[50%_75%]",
      alt: "Празната слънчева зала на доджото със светли ивици по татамито",
    },
    {
      // OWNER-CONFIRM (Q7): "кимоно не е нужно" is migration-team copy, not from Wix.
      title: "Елате с удобни дрехи",
      text: "Спортен екип е достатъчен. Кимоно не е нужно за първата тренировка.",
      photo: "kids-class-hall",
      focus: "object-[60%_60%]",
      alt: "Детска група в просторната зала с големи прозорци",
    },
    {
      // OWNER-CONFIRM (Q14): the running order of a first class is DRAFT; "стойка, движение и безопасно падане" is migration-team copy.
      title: "Започваме с основите",
      text: "Стойка, движение и безопасно падане (укеми). Тренирате в двойки с партньор.",
      photo: "adults-practice-3",
      focus: "object-[45%_60%]",
      alt: "Практикуващи на светлото татами, единият е хвърлил партньора си",
    },
    {
      // OWNER-CONFIRM (Q1): terms of the free class and "продължавате в група" are migration-team copy.
      title: "Решете спокойно",
      text: "Първата тренировка е безплатна. Ако ви хареса, продължавате в група.",
      photo: "adults-seiza-line",
      focus: "object-[75%_55%]",
      alt: "Редица практикуващи в сейза в светлата зала на доджото",
    },
  ],
  path: {
    title: "Айкидо: пътят към хармонията",
    // The dojo's own philosophy text (Wix home), shortened without changing its meaning.
    statement:
      "Обучението в айкидо не акцентува към боя и състезателния принцип. Подпомагат се лидерските умения, работата в екип и вземането на решения, за които се носи отговорност.",
    intro: "Айкидо е традиционно японско бойно изкуство, създадено от О’Сенсей Морихей Уешиба.",
  },
  instructor: {
    name: "Сенсей Тодор Гетов",
    rank: "VI Дан Айкикай, главен инструктор",
    // Sourced (dojo/people.md): founder and head instructor, aikido since 1990, AWA member. Years of experience left out (Q44).
    text: [
      "Тодор Гетов е основател и главен инструктор на Шисейкан Айкидо Доджо. Практикува айкидо от 1990 г.",
      "Доджото е част от Aikido World Alliance (AWA).",
    ],
    // OWNER-CONFIRM (Q46): parental consent for the children in this photo; only the file name names a Sensei.
    photoAlt: "Сенсей с детската група в залата на доджото",
  },
  faqTitle: "Въпроси преди първата тренировка",
  signUp: {
    title: "Елате на първата си тренировка",
    text: "Първата тренировка е безплатна. Елате, вижте залата и решете спокойно.",
    callLead: "Предпочитате да говорите?",
    objections: ["Без опит", "Спортен екип, кимоно не е нужно", "Първата тренировка е безплатна", "Можете да се обадите"],
  },
  newsTitle: "Новини и семинари",
  galleryTitle: "Галерия",
};

const en: HomeContent = {
  hero: {
    kicker: "Shiseikan Aikido Dojo, Varna",
    lines: ["Your first", "class", "is free"],
    sub: "No experience needed, just comfortable sportswear. Children and adults train with Sensei Todor Getov, 6th Dan Aikikai.",
    phoneLead: "or call",
    slotsLabel: "Next classes",
    photoAlt: "A throw in aikido in front of the Aikido calligraphy in the dojo hall",
  },
  scheduleTitle: "Weekly schedule",
  scheduleLead: "Classes for young and old, at convenient times in the morning, evening and at weekends. Pick a class and the form fills itself in.",
  whoLabel: "Who trains with us",
  audiences: [
    {
      id: "deca",
      title: "Children",
      kinds: ["kids"],
      sentence: "Coordination, discipline and self-control for young children.",
    },
    {
      id: "vazrastni",
      title: "Adults",
      kinds: ["morning", "adults"],
      sentence: "Morning, evening and weekend classes to keep fit and refine technique.",
    },
    {
      id: "semeyno",
      title: "Together",
      kinds: ["family"],
      sentence: "On Sunday from 10:00 the young children train together with adults.",
    },
  ],
  firstTitle: "Your first class",
  firstLead: "You don’t need experience or special preparation. This is how you start.",
  steps: [
    {
      title: "Sign up",
      text: "Leave your name and phone number and we’ll call to find a day that suits you.",
      photo: "dojo-hall-warm-1",
      focus: "object-[50%_75%]",
      alt: "The empty sunlit dojo hall with bright stripes across the tatami",
    },
    {
      title: "Come in comfortable clothes",
      text: "Sportswear is enough. You don’t need a gi for your first class.",
      photo: "kids-class-hall",
      focus: "object-[60%_60%]",
      alt: "A children’s group in the spacious hall with large windows",
    },
    {
      title: "We start with the basics",
      text: "Posture, movement and safe falling (ukemi). You train in pairs with a partner.",
      photo: "adults-practice-3",
      focus: "object-[45%_60%]",
      alt: "Two people practising on the bright tatami, one has thrown his partner",
    },
    {
      title: "Decide in your own time",
      text: "The first class is free. If you enjoy it, you join a regular group.",
      photo: "adults-seiza-line",
      focus: "object-[75%_55%]",
      alt: "A row of students sitting in seiza in the bright dojo hall",
    },
  ],
  path: {
    title: "Aikido: the path to harmony",
    statement:
      "Aikido training does not emphasise fighting or competition. It supports leadership, teamwork and making decisions you take responsibility for.",
    intro: "Aikido is a traditional Japanese martial art created by O’Sensei Morihei Ueshiba.",
  },
  instructor: {
    name: "Sensei Todor Getov",
    rank: "6th Dan Aikikai, head instructor",
    text: [
      "Todor Getov is the founder and head instructor of Shiseikan Aikido Dojo. He has practised aikido since 1990.",
      "The dojo is part of the Aikido World Alliance (AWA).",
    ],
    photoAlt: "Sensei with the children’s group in the dojo hall",
  },
  faqTitle: "Questions before your first class",
  signUp: {
    title: "Come to your first class",
    text: "Your first class is free. Come, see the dojo and decide in your own time.",
    callLead: "Prefer to talk?",
    objections: ["No experience needed", "Sportswear, no gi needed", "The first class is free", "You can call us"],
  },
  newsTitle: "News & seminars",
  galleryTitle: "Gallery",
};

export const homeContent: Record<Locale, HomeContent> = { bg, en };
