import type { Locale } from "@/lib/site";

/**
 * /членове. Wix served a Members Area app shell here with no public content; this site has
 * no sign-in and no accounts, and the page says so. No invented member features.
 * OWNER-CONFIRM (Q50): whether the dojo wants a members area at all.
 */
export interface MembersCopy {
  title: string;
  crumb: string;
  lead: string;
  contact: string;
  phone: string;
  email: string;
  schedule: string;
  news: string;
}

export const membersCopy: Record<Locale, MembersCopy> = {
  bg: {
    title: "За членовете на доджото",
    crumb: "Членове",
    lead: "На този сайт няма вход и профили. Програмата и новините са отворени за всички, а за въпроси към главния инструктор ни пишете или се обадете.",
    contact: "Как да се свържете с нас",
    phone: "Телефон",
    email: "Имейл",
    schedule: "Седмична програма",
    news: "Новини",
  },
  en: {
    title: "For dojo members",
    crumb: "Members",
    lead: "This website has no sign-in and no profiles. The schedule and the news are open to everyone. If you have a question for the head instructor, email or call us.",
    contact: "How to reach us",
    phone: "Phone",
    email: "Email",
    schedule: "Weekly schedule",
    news: "News",
  },
};
