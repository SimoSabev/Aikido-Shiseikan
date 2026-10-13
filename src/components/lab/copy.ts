import type { PhotoKey } from "@/content/photos";
import type { ClassKind } from "@/content/schedule";

/**
 * Bulgarian copy shared by the lab concepts. Every line is either confirmed in
 * dojo/ or already shipped on the site; anything softer carries an
 * OWNER-CONFIRM comment and conservative wording. No prices, ages, ranks beyond
 * the sourced ones, counts or reviews.
 */

export const offer = {
  kicker: "Шисейкан Айкидо Доджо, Варна",
  h1: "Първата тренировка е безплатна",
  h1Lines: ["Първата", "тренировка", "е безплатна"],
  // OWNER-CONFIRM (Q7): "удобен спортен екип, кимоно не е нужно" is shipped migration copy, not from Wix.
  sub: "Без опит, с удобен спортен екип. Деца и възрастни тренират със Сенсей Тодор Гетов, VI дан Айкикай.",
  slotsLabel: "Най-близки тренировки",
} as const;

export const signUp = {
  title: "Елате на първата си тренировка",
  text: "Първата тренировка е безплатна. Елате, вижте залата и решете спокойно.",
} as const;

export const path = {
  title: "Айкидо: пътят към хармонията",
  intro: "Айкидо е традиционно японско бойно изкуство, създадено от О’Сенсей Морихей Уешиба.",
  // The dojo's own philosophy text (src/content/home.ts pathText), shortened without changing its meaning.
  quote:
    "Обучението в айкидо не акцентува към боя и състезателния принцип. То подпомага лидерските умения, работата в екип и вземането на решения, за които се носи отговорност.",
} as const;

export const instructor = {
  name: "Сенсей Тодор Гетов",
  rank: "VI Дан Айкикай, главен инструктор",
  // Sourced: founder and head instructor, aikido since 1990, AWA member (dojo/people.md). "35 години" is left out (Q44).
  text: [
    "Тодор Гетов е основател и главен инструктор на Шисейкан Айкидо Доджо. Практикува айкидо от 1990 г.",
    "Доджото е част от Aikido World Alliance (AWA). В залата се тренира в приятелска и подкрепяща среда.",
  ],
  // OWNER-CONFIRM: written consent of the parents for kids-group-sensei (children's faces); only the file name names a Sensei.
  photo: { name: "kids-group-sensei", alt: "Сенсей пред група деца в залата на доджото" },
} as const;

export interface Audience {
  id: string;
  title: string;
  kinds: readonly ClassKind[];
  sentence: string;
  photo: PhotoKey;
  focus: string;
  alt: string;
}

export const audiences: readonly Audience[] = [
  {
    id: "deca",
    title: "Деца",
    kinds: ["kids"],
    // OWNER-CONFIRM (Q24): "безопасна среда" is shipped site copy; evidence behind it is not in dojo/.
    sentence: "Координация, дисциплина и самообладание в игрива, безопасна среда.",
    photo: "kids-class-wide",
    focus: "object-[60%_65%]",
    alt: "Деца се покланят в голямата зала на доджото",
  },
  {
    id: "vazrastni",
    title: "Възрастни",
    kinds: ["morning", "adults"],
    sentence: "Сутрешни, вечерни и уикенд тренировки за поддържане на форма и техника.",
    photo: "adults-practice-3",
    focus: "object-[45%_60%]",
    alt: "Двама практикуващи на светлото татами, единият е хвърлил партньора си",
  },
  {
    id: "semeyno",
    title: "Семейно",
    kinds: ["family"],
    sentence: "В неделя от 10:00 малките деца тренират заедно с възрастните.",
    photo: "kids-ukemi-help",
    focus: "object-[55%_40%]",
    alt: "Тийнейджър на колене помага на дете при падане",
  },
];

export interface FirstClassStep {
  title: string;
  lines: readonly string[];
  photo: PhotoKey;
  focus: string;
  alt: string;
}

/** The six moments of a first class, in order. See the OWNER-CONFIRM notes per step. */
export const firstClassSteps: readonly FirstClassStep[] = [
  {
    title: "Запишете се",
    lines: [
      "Оставете име, телефон и възраст във формуляра.",
      "Може да изберете час от програмата, той се попълва във формуляра.",
      "Ще ви се обадим, за да изберем удобен ден.",
    ],
    photo: "dojo-hall-warm-1",
    focus: "object-[50%_75%]",
    alt: "Празната слънчева зала на доджото със светли ивици по татамито",
  },
  {
    title: "Елате с удобни дрехи",
    lines: [
      "Спортен екип е достатъчен. Кимоно не е нужно за първата тренировка.",
      "Залата е на ул. „Петко Стайнов“ 3, ССБ „Успех“, ет. 4, във Варна.",
    ],
    photo: "adults-practice-3",
    focus: "object-[45%_60%]",
    alt: "Практикуващи в светлата зала по време на тренировка по двойки",
  },
  {
    title: "Поздрав в началото",
    lines: [
      // OWNER-CONFIRM (Q14): the running order of a class is DRAFT in dojo/first-class.md; typical aikido practice, not a dojo statement.
      "Обикновено тренировката започва с поздрав на татамито. Татамито е постелката, на която се тренира.",
      "Не са нужни опит и специална подготовка.",
    ],
    photo: "adults-seiza-line",
    focus: "object-[75%_55%]",
    alt: "Редица практикуващи в сейза в светлата зала на доджото",
  },
  {
    title: "Загрявка и безопасно падане",
    lines: [
      // OWNER-CONFIRM (Q14): "загрявка" is DRAFT; "стойка, движение и безопасно падане" is shipped migration copy.
      "Обикновено следва загрявка. После започваме с основите: стойка, движение и безопасно падане.",
      "Падането се нарича укеми. Учи се стъпка по стъпка.",
    ],
    photo: "kids-ukemi-help",
    focus: "object-[55%_40%]",
    alt: "Тийнейджър на колене помага на дете при падане",
  },
  {
    title: "Тренирате в двойки",
    lines: [
      "Тренирате с партньор. Учите се да контролирате силата и скоростта си.",
      "Курсът въвежда основите на хвърлянията и контрола на ставите.",
      "Няма състезание.",
    ],
    photo: "adults-wrist-grab",
    focus: "object-[55%_50%]",
    alt: "Жена и млад мъж упражняват хват за китка отблизо",
  },
  {
    title: "Поздрав и решение",
    lines: [
      // OWNER-CONFIRM (Q14): the closing bow is DRAFT; "решете спокойно" and the free class are shipped copy.
      "Обикновено тренировката свършва с поздрав. Първата тренировка е безплатна.",
      "Ако ви хареса, продължавате в група. Решете спокойно.",
    ],
    photo: "seminar-seiza-bw",
    focus: "object-[25%_55%]",
    alt: "Черно-бяла редица мъже в сейза на татамито",
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

/** Only answers marked confirmed in dojo/faq.md (1.2, 1.3, 3.1, 4.4, 4.6, 5.2), kept word for word. */
export const faq: readonly FaqItem[] = [
  {
    q: "Подходящо ли е за възрастни начинаещи?",
    a: "Да. Курсът за начинаещи е за жени и мъже без опит в айкидо. Не се изискват специални физически способности.",
  },
  {
    q: "Трябва ли да съм във форма или гъвкав?",
    a: "Не. Не са нужни опит и специална подготовка. Заниманията развиват координация, гъвкавост и издръжливост.",
  },
  {
    q: "Какво да облека на първата тренировка?",
    a: "Достатъчен е спортен екип. Кимоно не е нужно за първата тренировка.",
  },
  {
    q: "Наистина ли първата тренировка е безплатна?",
    a: "Първата тренировка е безплатна. Елате, вижте залата и решете спокойно.",
  },
  {
    q: "Как да се запиша?",
    a: "Попълнете формуляра на страницата за безплатна тренировка или се обадете на +359 888 005561. Ще ви се обадим, за да изберем удобен ден.",
  },
  {
    q: "Защо няма състезания?",
    a: "Обучението по айкидо не акцентува към боя и състезателния принцип. Бойните знания развиват защитните навици и поведението в житейски ситуации. Подпомагат се лидерските умения, работата в екип и вземането на решения, за които се носи отговорност.",
  },
];
