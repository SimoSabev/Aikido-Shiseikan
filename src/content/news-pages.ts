import type { Locale } from "@/lib/site";

/**
 * The words of the news list, the post pages, events, seminars, partners and the 404 (design v25).
 * BG news and post copy from concept 25 (novini.html, post.html); events, seminars and partners keep
 * the copy of the v3 pages verbatim. EN mirrors BG. Posts themselves exist only in Bulgarian.
 */
export const newsCopy = {
  bg: {
    title: "Новини и семинари",
    lead: "Новини, курсове и семинари на Шисейкан Айкидо Доджо.",
    latest: "Последна публикация",
    count: (n: number) => `${n} ${n === 1 ? "публикация" : "публикации"}`,
    read: "Прочетете публикацията",
    more: "Още публикации",
    category: { news: "Новини", seminari: "Семинари" },
    onlySeminars: "Само семинарите",
    allPosts: "Всички публикации",
    empty: "Все още няма публикации.",
    catTitle: "Семинари",
    catLead: "Семинари, организирани и посетени от Шисейкан Айкидо Доджо.",
    published: "Публикувано",
  },
  en: {
    title: "News and seminars",
    lead: "News, courses and seminars from Shiseikan Aikido Dojo. Posts are published in Bulgarian.",
    latest: "Latest post",
    count: (n: number) => `${n} ${n === 1 ? "post" : "posts"}`,
    read: "Read the post",
    more: "More posts",
    category: { news: "News", seminari: "Seminars" },
    onlySeminars: "Seminars only",
    allPosts: "All posts",
    empty: "There are no posts yet.",
    catTitle: "Seminars",
    catLead: "Seminars organised and attended by Shiseikan Aikido Dojo.",
    published: "Published",
  },
} as const;

/** The reading page (posts are Bulgarian only). */
export const postCopy = {
  crumb: "Новини и семинари",
  minutes: (n: number) => `${n} ${n === 1 ? "минута" : "минути"} четене`,
  back: "Обратно към новините",
  posterAlt: (title: string) => `Плакат към публикацията: ${title}`,
} as const;

/**
 * Wix Events pages (/event-list, /events-page): the app never held an event.
 * OWNER-CONFIRM (Q17): dates and fee of the next international summer camp.
 */
export const eventsCopy = {
  bg: {
    title: "Събития",
    lead: "В момента няма обявени събития. Курсовете и семинарите обявяваме в новините.",
    photoAlt: "Практикуващи на светлото татами, единият е хвърлил партньора си",
    where: "Курсове и семинари",
    callLead: "Въпроси? Обадете се на",
    news: "Новини",
    seminars: "Семинари",
  },
  en: {
    title: "Events",
    lead: "There are no events announced at the moment. We announce courses and seminars in the news.",
    photoAlt: "Two people practising on the bright tatami, one has thrown his partner",
    where: "Courses and seminars",
    callLead: "Questions? Call",
    news: "News",
    seminars: "Seminars",
  },
} as const;

/**
 * Seminars and camps come from the posts only; no event date is invented.
 * OWNER-CONFIRM (Q17): dates and fee of the next summer camp.
 * OWNER-CONFIRM (Q10): permission to repeat the visiting shihan's names and ranks.
 */
export const seminarsCopy = {
  bg: {
    title: "Семинари на Шисейкан Варна",
    lead: "Шисейкан Айкидо доджо Варна е активен организатор и участник в множество семинари.",
    featured: "Летен семинар 2026",
    featuredText:
      "През юни 2026\u00a0г. летният семинар във Варна се проведе с инструктори от Aikido World Alliance: Шихан Андрю Сато (VII\u00a0дан Айкикай), Леонардо Х. Саканаши (VI\u00a0дан Айкикай) и Тодор Гетов (VI\u00a0дан Айкикай). Доджото посрещна гости от цял свят.",
    groupAlt: "Участници в международен семинар по айкидо във Варна",
    read: "Прочетете за семинара 2026",
    more: "Семинари и лагери в новините",
    allNews: "Всички новини",
  },
  en: {
    title: "Shiseikan Varna seminars",
    lead: "Shiseikan Aikido Dojo Varna organises and takes part in many seminars.",
    featured: "Summer seminar 2026",
    featuredText:
      "In June 2026 the summer seminar in Varna was led by Aikido World Alliance instructors: Shihan Andrew Sato (7th\u00a0Dan Aikikai), Leonardo H. Sakanashi (6th\u00a0Dan Aikikai) and Todor Getov (6th\u00a0Dan Aikikai). The dojo welcomed guests from around the world.",
    groupAlt: "Participants at an international aikido seminar in Varna",
    read: "Read about the 2026 seminar (BG)",
    more: "Seminars and camps in the news",
    allNews: "All news",
  },
} as const;

export const sponsorsCopy = {
  bg: {
    title: "Нашите партньори",
    lead: "Благодарим на партньорите, които подкрепят доджото и семинарите, които организираме.",
    seminarLead:
      "Организацията на летния семинар през 2026 г. беше подкрепена от Бул Имот, Brevco, Силекс Арт, Plasico IT Superstore, Top Rent-a-Car и ПИАР Петров Строй.",
    seminarLink: "Прочетете за семинара",
    logoOf: "Лого на",
    list: "Партньори на доджото",
    newWindow: " (нов прозорец)",
  },
  en: {
    title: "Our partners",
    lead: "Thank you to the partners who support the dojo and the seminars we organise.",
    seminarLead:
      "The 2026 summer seminar was supported by Bul Imot, Brevco, Silex Art, Plasico IT Superstore, Top Rent-a-Car and PR Petrov Stroy.",
    seminarLink: "Read about the seminar (BG)",
    logoOf: "Logo of",
    list: "Partners of the dojo",
    newWindow: " (new window)",
  },
} as const;

/** The 404 beside i18n's notFound title, body and home label. */
export const notFoundCopy = {
  bg: { ways: "Накъде оттук" },
  en: { ways: "Where to go from here" },
} as const satisfies Record<Locale, unknown>;

/** The summer seminar post, linked from the seminars and partners pages (a Wix post URL). */
export const SUMMER_POST = "/post/годишен-летен-семинар-по-айкидо-варна-българия";
