import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";
import data from "./data/faq.json";

export interface FaqItem {
  id: string;
  q: string;
  a: string;
}

/** Written in an answer, this word becomes the dojo's phone from the admin's "Контакти". */
export const PHONE_TOKEN = { bg: "{телефон}", en: "{phone}" } as const;

/**
 * Questions and answers for visitors, edited in the admin (/keystatic, "Чести въпроси"), which
 * writes src/content/data/faq.json. Read on /free-training, where the same answers also feed the
 * FAQPage JSON-LD (src/components/JsonLd.tsx); the page opens the first item, so the beginner's
 * first worry (fitness) stays first. Every shipped answer is a line marked `confirmed` in
 * dojo/faq.md (sections 1.3, 3.1, 4.4, 4.6, 5.2 and the phone contact in dojo/people.md).
 * OWNER-CONFIRM: the clothes answer is migration-team copy (Q7); the booking answer promises a
 * call back (Q1, Q34); no price is published (Q2, Q3).
 */
function items(locale: Locale): readonly FaqItem[] {
  return data[locale]
    .map((item) => ({ q: item.q.trim(), a: item.a.trim() }))
    .filter((item) => item.q && item.a)
    .map((item, i) => ({
      id: `q${i + 1}`,
      q: item.q,
      // Either spelling works in either language, so a copied answer keeps its phone.
      a: item.a.replaceAll(PHONE_TOKEN.bg, dojo.phone).replaceAll(PHONE_TOKEN.en, dojo.phone),
    }));
}

export const faq: Record<Locale, readonly FaqItem[]> = { bg: items("bg"), en: items("en") };
