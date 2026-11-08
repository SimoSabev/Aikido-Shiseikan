import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";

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

/** The privacy page: the head and the policy text. It states only what the site does (form, mail, hosting, map). */
export interface PrivacyCopy {
  title: string;
  crumb: string;
  updated: string;
  sections: readonly (readonly [string, string])[];
}

export function privacyCopy(locale: Locale): PrivacyCopy {
  // OWNER-CONFIRM (Q39): the controller's legal form, registered name and EIK; the dojo name stands in.
  const addr = dojo.address[locale];
  const where = `${addr.street}, ${addr.city}`;
  if (locale === "en") {
    return {
      title: "Privacy policy",
      crumb: "Privacy",
      updated: "Last updated: November 2026",
      sections: [
        ["Who processes the data", `${dojo.nameEn}, ${where}. Phone: ${dojo.phone}, email: ${dojo.email}.`],
        ["What we collect", "Your name, phone number and age, which you enter in the free class form, and, if you choose one, a class or a group. We do not ask for a surname or an email address."],
        ["Why we use it", "Only to contact you about classes, groups and courses. We do not send advertising or sell data."],
        ["How the data reaches us", `The form sends your request by email to the dojo through Resend, an email service based in the USA, and it arrives in the dojo’s Gmail inbox (${dojo.email}). The website is hosted by Vercel, also based in the USA, which keeps technical server logs, such as the IP address, the time and the page requested, to run and protect the site. Because both companies are in the USA, the data may be processed outside the EU.`],
        // OWNER-CONFIRM: retention period (Q28). The 12 months are migration copy.
        ["How long we keep it", "Up to 12 months after our last contact, unless you become a member of the dojo."],
        ["Your rights", "You may request access, correction or deletion of your data at any time via the email above, and you may complain to the Bulgarian Commission for Personal Data Protection."],
        ["Cookies", "The website sets no tracking, analytics or advertising cookies for visitors. The site’s admin panel may set sign-in cookies, but only for the owner when signing in to edit the content, never for visitors."],
        ["Map", "The map on the Contacts page comes from OpenStreetMap and loads only after you click “Show the map”. Before that click no data goes to OpenStreetMap. After it, OpenStreetMap receives your IP address, as with any page loaded from its servers. The “Open in Google Maps” link takes you to Google’s website."],
      ],
    };
  }
  return {
    title: "Политика за поверителност",
    crumb: "Поверителност",
    updated: "Последна актуализация: ноември 2026 г.",
    sections: [
      ["Кой обработва данните", `${dojo.name}, ${where}. Телефон: ${dojo.phone}, имейл: ${dojo.email}.`],
      ["Какви данни събираме", "Име, телефон и възраст, които попълвате във формуляра за безплатна тренировка, и по желание избран час или група. Не искаме фамилия и имейл."],
      ["За какво ги използваме", "Единствено за да се свържем с вас относно тренировки, групи и курсове. Не изпращаме реклами и не продаваме данни."],
      ["Как данните стигат до нас", `Формулярът изпраща заявката по имейл до доджото чрез Resend, услуга за имейли от САЩ, и тя пристига в пощата на доджото в Gmail (${dojo.email}). Сайтът се хоства от Vercel, също от САЩ, който пази технически записи на сървъра, като IP адрес, час и поискана страница, за да работи и да е защитен. Тъй като двете компании са от САЩ, данните може да се обработват извън ЕС.`],
      // OWNER-CONFIRM: retention period (Q28). The 12 months are migration copy.
      ["Колко време ги пазим", "До 12 месеца след последния контакт, освен ако не станете член на доджото."],
      ["Вашите права", "Можете да поискате достъп, корекция или изтриване на данните си по всяко време на посочения имейл. Имате право на жалба до Комисията за защита на личните данни."],
      ["Бисквитки", "Сайтът не задава на посетителите проследяващи, аналитични или рекламни бисквитки. Административният панел на сайта може да запише бисквитки за вход, но само на собственика, когато влиза да редактира съдържанието, никога на посетителите."],
      ["Карта", "Картата на страницата „Контакти“ идва от OpenStreetMap и се зарежда едва след като натиснете „Покажете картата“. Преди това към OpenStreetMap не се изпращат никакви данни. След натискането OpenStreetMap получава вашия IP адрес, както при всяко зареждане от неговите сървъри. Връзката „Отворете в Google Maps“ води към сайта на Google."],
    ],
  };
}
