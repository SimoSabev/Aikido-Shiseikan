import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";

export interface FaqItem {
  id: string;
  q: string;
  a: string;
}

/**
 * Questions and answers for visitors. Every answer is a line marked `confirmed`
 * in dojo/faq.md (sections 1.3, 3.1, 4.4, 4.6, 5.2 and the phone contact in
 * dojo/people.md), kept at its own strength. Read on /free-training, where the same answers
 * also feed the FAQPage JSON-LD (src/components/JsonLd.tsx). The fitness question comes first:
 * the page opens the first item by default, and it is the beginner's first worry.
 * OWNER-CONFIRM: the clothes answer is migration-team copy (Q7); the booking
 * answer promises a call back (Q1, Q34).
 */
export const faq: Record<Locale, readonly FaqItem[]> = {
  bg: [
    {
      id: "fitness",
      q: "Трябва ли да съм във форма или гъвкав?",
      a: "Не. Не са нужни опит и специална подготовка. Заниманията развиват координация, гъвкавост и издръжливост.",
    },
    {
      id: "clothes",
      q: "Какво да облека на първата тренировка?",
      a: "Достатъчен е спортен екип. Кимоно не е нужно за първата тренировка.",
    },
    {
      id: "free",
      q: "Наистина ли първата тренировка е безплатна?",
      // OWNER-CONFIRM (Q2, Q3): no price is published; the price line is the wording of dojo/faq.md 4.1.
      a: "Първата тренировка е безплатна. Елате, вижте залата и решете спокойно. Цените за редовните занимания ви съобщаваме по телефон или при първото посещение.",
    },
    {
      id: "competition",
      q: "Защо няма състезания?",
      a: "Обучението по айкидо не акцентува към боя и състезателния принцип. Бойните знания развиват защитните навици и поведението в житейски ситуации. Подпомагат се лидерските умения, работата в екип и вземането на решения, за които се носи отговорност.",
    },
    {
      id: "book",
      q: "Как да се запиша?",
      a: `Попълнете формуляра за безплатна тренировка или се обадете на ${dojo.phone}. Ще ви се обадим, за да изберем удобен ден.`,
    },
    {
      id: "call",
      q: "Мога ли първо да се обадя?",
      a: `Да. Обадете се на ${dojo.phone}. Това е телефонът на главния инструктор ${dojo.headInstructor.bg}.`,
    },
  ],
  en: [
    {
      id: "fitness",
      q: "Do I need to be fit or flexible?",
      a: "No. You don’t need experience or special preparation. Classes develop coordination, flexibility and endurance.",
    },
    {
      id: "clothes",
      q: "What should I wear to the first class?",
      a: "Sportswear is enough. You don’t need a keikogi (training uniform) for your first class.",
    },
    {
      id: "free",
      q: "Is the first class really free?",
      a: "The first class is free. Come, see the dojo and decide in your own time. We tell you the prices of the regular classes by phone or at your first visit.",
    },
    {
      id: "competition",
      q: "Why are there no competitions?",
      a: "Aikido training does not emphasise fighting or competition. What you learn as a martial art builds habits of protecting yourself and shapes how you act in everyday situations. It also develops leadership, teamwork and the ability to make decisions and take responsibility for them.",
    },
    {
      id: "book",
      q: "How do I sign up?",
      a: `Fill in the free class form or call ${dojo.phone}. We’ll call you to find a day that suits you.`,
    },
    {
      id: "call",
      q: "Can I call first?",
      a: `Yes. Call ${dojo.phone}. It is the phone of the head instructor, ${dojo.headInstructor.en}.`,
    },
  ],
};
