import type { Locale } from "@/lib/site";

/**
 * The v3 hero copy, read only by the v3 home/Hero.tsx that is kept outside the v25 site for now;
 * the v25 landing reads src/content/landing.ts. Every line is either carried over from the Wix home page,
 * confirmed in dojo/ or already shipped migration copy; anything softer carries an OWNER-CONFIRM
 * comment and conservative wording. No prices, ages, counts, reviews, ranks beyond the sourced
 * ones, and no "30" / "35" / "1995" claims (Q43, Q44 are open). EN mirrors BG.
 */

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
}

const bg: HomeContent = {
  hero: {
    kicker: "Шисейкан Айкидо Доджо, Варна",
    lines: ["Айкидо във Варна,", "при Сенсей Тодор Гетов."],
    offer: "Първата тренировка е безплатна.",
    // dojo/faq.md 1.3: "Не са нужни опит и специална подготовка" is shipped copy.
    audience: "За деца и възрастни. Не са нужни опит и специална подготовка.",
    // dojo/people.md: VI Dan Aikikai and practising since 1990 are confirmed; AWA membership is confirmed (facts.md §6).
    credentials: "VI дан Айкикай, практикува айкидо от 1990 г. Шисейкан е част от Aikido World Alliance.",
    phoneLead: "или се обадете на",
    slotsLabel: "Най-близки тренировки",
    photoAlt: "Дълга редица практикуващи в сейза на татамито по време на семинар",
  },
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
};

export const homeContent: Record<Locale, HomeContent> = { bg, en };
