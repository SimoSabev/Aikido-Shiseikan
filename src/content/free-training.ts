import type { Locale } from "@/lib/site";

/**
 * The free-class page (design v25, concept 25 zapis.html). BG is the concept's copy, EN its mirror.
 * The questions are src/content/faq.ts (they also feed the FAQPage JSON-LD), the four steps are the
 * landing's (src/content/landing.ts), the kit line is the landing hero's.
 * OWNER-CONFIRM (Q1, Q34): the call back to agree a day and group; no person, no deadline.
 */
export interface FreeTrainingCopy {
  title: string;
  crumb: string;
  lead: string;
  orCall: string;
  formLabel: string;
  asideTitle: string;
  asideWho: (name: string) => string;
  stepsTitle: string;
  faqTitle: string;
}

const bg: FreeTrainingCopy = {
  title: "Запишете се за безплатна тренировка",
  crumb: "Безплатна тренировка",
  lead: "Оставете име и телефон. Ще ви се обадим, за да уточним ден и група.",
  orCall: "Или се обадете:",
  formLabel: "Заявка",
  asideTitle: "Предпочитате да се обадите?",
  asideWho: (name) => `${name}, главен инструктор.`,
  stepsTitle: "Как започвате",
  faqTitle: "Въпроси преди първата тренировка",
};

const en: FreeTrainingCopy = {
  title: "Book your free class",
  crumb: "Free class",
  lead: "Leave your name and phone. We will call you to agree on a day and a group.",
  orCall: "Or call:",
  formLabel: "Request",
  asideTitle: "Would you rather call?",
  asideWho: (name) => `${name}, head instructor.`,
  stepsTitle: "How to start",
  faqTitle: "Questions before your first class",
};

export const freeTrainingCopy: Record<Locale, FreeTrainingCopy> = { bg, en };

/** The privacy page: the head and the policy text, kept verbatim from the v3 page. */
export interface PrivacyCopy {
  title: string;
  crumb: string;
  updated: string;
  sections: readonly (readonly [string, string])[];
}

export function privacyCopy(locale: Locale, contact: { email: string; phone: string }): PrivacyCopy {
  // OWNER-CONFIRM (dojo/policies.md): the 12-month retention period is migration copy.
  if (locale === "en") {
    return {
      title: "Privacy policy",
      crumb: "Privacy",
      updated: "Last updated: October 2026",
      sections: [
        ["Who processes the data", `Shiseikan Aikido Dojo, Varna. Contact: ${contact.email}, ${contact.phone}.`],
        ["What we collect", "First name, last name, phone, email and age, only when you send them through the sign-up forms."],
        ["Why we use it", "Only to contact you about classes, groups and courses. We do not send advertising or sell data."],
        ["How long we keep it", "Up to 12 months after our last contact, unless you become a club member."],
        ["Your rights", "You may request access, correction or deletion of your data at any time via the email above, and you may complain to the Bulgarian Commission for Personal Data Protection."],
        ["Cookies and map", "This website itself does not set cookies. The Google Maps map in the footer is loaded from Google: when it loads, Google receives your IP address and may set its own cookies. It does not send us any data about you."],
      ],
    };
  }
  return {
    title: "Политика за поверителност",
    crumb: "Поверителност",
    updated: "Последна актуализация: октомври 2026 г.",
    sections: [
      ["Кой обработва данните", `Шисейкан Айкидо Доджо, Варна. Контакт: ${contact.email}, ${contact.phone}.`],
      ["Какви данни събираме", "Име, фамилия, телефон, имейл и възраст, само когато ги изпратите чрез формулярите за записване."],
      ["За какво ги използваме", "Единствено за да се свържем с вас относно тренировки, групи и курсове. Не изпращаме реклами и не продаваме данни."],
      ["Колко време ги пазим", "До 12 месеца след последния контакт, освен ако не станете член на клуба."],
      ["Вашите права", "Можете да поискате достъп, корекция или изтриване на данните си по всяко време на посочения имейл. Имате право на жалба до Комисията за защита на личните данни."],
      ["Бисквитки и карта", "Самият сайт не задава бисквитки. Картата на Google Maps във футъра се зарежда от Google: при зареждането Google получава вашия IP адрес и може да запише свои бисквитки. Тя не ни изпраща данни за вас."],
    ],
  };
}
