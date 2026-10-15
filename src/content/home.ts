import type { Locale } from "@/lib/site";
import type { ClassKind } from "./schedule";

/**
 * Home page copy (redesign v3). Every line is either carried over from the Wix home page,
 * confirmed in dojo/ or already shipped migration copy; anything softer carries an OWNER-CONFIRM
 * comment and conservative wording. No prices, ages, counts, reviews, ranks beyond the sourced
 * ones, and no "30" / "35" / "1995" claims (Q43, Q44 are open). EN mirrors BG.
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
}

/** One line of the instructor's imprint: a label and a sourced value. */
export interface ImprintLine {
  label: string;
  value: string;
}

export interface HomeContent {
  hero: {
    kicker: string;
    lines: readonly string[];
    offer: string;
    audience: string;
    credentials: string;
    phoneLead: string;
    slotsLabel: string;
    photoAlt: string;
  };
  scheduleTitle: string;
  scheduleLead: string;
  bookSlot: string;
  audiences: readonly Audience[];
  firstTitle: string;
  steps: readonly FirstClassStep[];
  path: { title: string; statement: string; intro: string; audiencesLabel: string };
  instructor: { name: string; imprint: readonly ImprintLine[]; photoAlt: string };
  faqTitle: string;
  signUp: { title: string; lead: string; callLead: string };
  newsTitle: string;
  galleryTitle: string;
}

const bg: HomeContent = {
  hero: {
    kicker: "Шисейкан Айкидо Доджо, Варна",
    lines: ["Айкидо във Варна,", "при Сенсей Тодор Гетов."],
    offer: "Първата тренировка е безплатна.",
    // dojo/faq.md 1.3: "Не са нужни опит и специална подготовка" is shipped copy.
    audience: "За деца и възрастни. Не са нужни опит и специална подготовка.",
    // dojo/people.md: VI Dan Aikikai and practising since 1990 are confirmed; AWA membership is confirmed (facts.md §6).
    credentials: "VI дан Айкикай, практикува айкидо от 1990 г. Шисейкан е част от Aikido World Alliance.",
    phoneLead: "или се обадете на",
    slotsLabel: "Най-близки тренировки",
    photoAlt: "Дълга редица практикуващи в сейза на татамито по време на семинар",
  },
  scheduleTitle: "Седмицата в доджото",
  scheduleLead: "Изберете час и формулярът се попълва сам.",
  bookSlot: "Запази този час",
  audiences: [
    {
      id: "deca",
      title: "Деца",
      kinds: ["kids"],
      sentence: "Координация, дисциплина и самообладание.",
    },
    {
      id: "vazrastni",
      title: "Възрастни",
      kinds: ["morning", "adults"],
      sentence: "Сутрешни, вечерни и уикенд тренировки за поддържане на форма и техника.",
    },
    {
      id: "smesena",
      title: "Смесена",
      kinds: ["mixed"],
      sentence: "В неделя от 10:00 децата и възрастните тренират заедно.",
    },
  ],
  firstTitle: "Какво следва",
  steps: [
    {
      title: "Изпращате заявка",
      text: "Име, телефон и възраст. Можете да изберете и час от програмата.",
    },
    {
      // OWNER-CONFIRM (Q34, Q54): who calls and how soon is not confirmed; no name, no deadline.
      title: "Обаждаме се",
      text: "Ще ви се обадим, за да изберем удобен ден и група.",
    },
    {
      // OWNER-CONFIRM (Q7): "кимоно не е нужно" is migration-team copy, not from Wix.
      title: "Идвате с удобни дрехи",
      text: "Спортен екип е достатъчен. Кимоно не е нужно за първата тренировка.",
    },
    {
      // OWNER-CONFIRM (Q1): terms of the free class and "продължавате в група" are migration-team copy.
      title: "Решавате спокойно",
      text: "Първата тренировка е безплатна. Ако ви хареса, продължавате в група.",
    },
  ],
  path: {
    title: "Айкидо: пътят към хармонията",
    // The dojo's own philosophy text (Wix home), shortened without changing its meaning.
    statement:
      "Обучението в айкидо не акцентува към боя и състезателния принцип. Подпомагат се лидерските умения, работата в екип и вземането на решения, за които се носи отговорност.",
    intro: "Айкидо е традиционно японско бойно изкуство, създадено от О’Сенсей Морихей Уешиба.",
    audiencesLabel: "Кой тренира при нас",
  },
  instructor: {
    name: "Сенсей Тодор Гетов",
    // Sourced (dojo/people.md): founder and head instructor, VI Dan Aikikai, aikido since 1990, AWA member. Years of experience left out (Q44).
    imprint: [
      { label: "Роля", value: "Основател и главен инструктор на Шисейкан Айкидо Доджо" },
      { label: "Степен", value: "VI дан Айкикай" },
      { label: "Практикува айкидо", value: "от 1990 г." },
      { label: "Организация", value: "Aikido World Alliance (AWA), основана от Шихан Андрю Сато, VII дан Айкикай" },
    ],
    // OWNER-CONFIRM (Q46): parental consent for the children in this photo; only the file name names a Sensei.
    photoAlt: "Сенсей с детската група в залата на доджото",
  },
  faqTitle: "Въпроси преди първата тренировка",
  signUp: {
    title: "Запишете се за безплатна тренировка",
    lead: "Елате, вижте залата и решете спокойно.",
    callLead: "Предпочитате да говорите?",
  },
  newsTitle: "Новини и семинари",
  galleryTitle: "Залата и хората",
};

const en: HomeContent = {
  hero: {
    kicker: "Shiseikan Aikido Dojo, Varna",
    lines: ["Aikido in Varna,", "with Sensei Todor Getov."],
    offer: "Your first class is free.",
    audience: "For children and adults. You need no experience or special preparation.",
    credentials: "6th Dan Aikikai, practising aikido since 1990. Shiseikan is part of the Aikido World Alliance.",
    phoneLead: "or call",
    slotsLabel: "Next classes",
    photoAlt: "A long line of students kneeling in seiza on the tatami during a seminar",
  },
  scheduleTitle: "The week at the dojo",
  scheduleLead: "Pick a class and the form fills itself in.",
  bookSlot: "Book this class",
  audiences: [
    {
      id: "deca",
      title: "Children",
      kinds: ["kids"],
      sentence: "Coordination, discipline and self-control.",
    },
    {
      id: "vazrastni",
      title: "Adults",
      kinds: ["morning", "adults"],
      sentence: "Morning, evening and weekend classes to keep fit and refine technique.",
    },
    {
      id: "smesena",
      title: "Mixed class",
      kinds: ["mixed"],
      sentence: "On Sunday from 10:00 children and adults train together.",
    },
  ],
  firstTitle: "What happens next",
  steps: [
    {
      title: "You send a request",
      text: "Name, phone and age. You can also pick a class from the schedule.",
    },
    {
      title: "We call you",
      text: "We will call to choose a day and a group that suit you.",
    },
    {
      title: "You come in comfortable clothes",
      text: "Sportswear is enough. You don’t need a gi for your first class.",
    },
    {
      title: "You decide in your own time",
      text: "The first class is free. If you enjoy it, you join a regular group.",
    },
  ],
  path: {
    title: "Aikido: the path to harmony",
    statement:
      "Aikido training does not emphasise fighting or competition. It supports leadership, teamwork and making decisions you take responsibility for.",
    intro: "Aikido is a traditional Japanese martial art created by O’Sensei Morihei Ueshiba.",
    audiencesLabel: "Who trains with us",
  },
  instructor: {
    name: "Sensei Todor Getov",
    imprint: [
      { label: "Role", value: "Founder and head instructor of Shiseikan Aikido Dojo" },
      { label: "Rank", value: "6th Dan Aikikai" },
      { label: "Practising aikido", value: "since 1990" },
      { label: "Organisation", value: "Aikido World Alliance (AWA), founded by Shihan Andrew Sato, 7th Dan Aikikai" },
    ],
    photoAlt: "Sensei with the children’s group in the dojo hall",
  },
  faqTitle: "Questions before your first class",
  signUp: {
    title: "Book your free class",
    lead: "Come, see the dojo and decide in your own time.",
    callLead: "Prefer to talk?",
  },
  newsTitle: "News & seminars",
  galleryTitle: "The hall and the people",
};

export const homeContent: Record<Locale, HomeContent> = { bg, en };
