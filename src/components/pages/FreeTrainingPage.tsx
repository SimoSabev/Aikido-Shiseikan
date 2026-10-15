import { FindUs } from "@/components/FindUs";
import { AikidoWords, ParentsBlock } from "@/components/FirstTimeHelp";
import { BookingForm } from "@/components/booking/BookingForm";
import { PageHero } from "@/components/PageHero";
import { FaqSection } from "@/components/home/FaqSection";
import { FirstSteps } from "@/components/home/FirstSteps";
import { linkClass } from "@/components/ui";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";
import { t } from "@/lib/i18n";

type Props = { locale: Locale };

/**
 * Only lines already shipped on the site and confirmed in dojo/first-class.md.
 * OWNER-CONFIRM (Q7): "кимоно не е нужно" is migration copy, not from Wix.
 * OWNER-CONFIRM (Q1, Q34): the call back to choose a day.
 */
const copy = {
  bg: {
    title: "Запишете се за безплатна тренировка",
    lead: "Първата тренировка е безплатна. Елате, вижте залата и решете спокойно.",
    points: [
      "Без опит и без специална подготовка",
      "Удобни спортни дрехи, кимоно не е нужно",
      "За малки деца и възрастни",
      "Ще ви се обадим, за да изберем удобен ден",
    ],
    orCall: "Предпочитате да говорите?",
  },
  en: {
    title: "Book your free class",
    lead: "The first class is free. Come, see the dojo and decide in your own time.",
    points: [
      "No experience or special fitness needed",
      "Comfortable sportswear, no gi required",
      "For young children and adults",
      "We’ll call you to find a day that suits you",
    ],
    orCall: "Prefer to talk?",
  },
} as const;

/**
 * Form first: a type-only head with the lead set beside the title, then the ruled form on a deep
 * band. The rest alternates paper and deep: steps, parents, words, FAQ, how to find us.
 */
export function FreeTrainingPage({ locale }: Props) {
  const c = copy[locale];
  const d = t(locale);

  return (
    <>
      <PageHero title={c.title} lead={c.lead} isSplit />

      <section id="zapishi-se" className="scroll-mt-24 bg-washi-2 py-[var(--major)]" aria-label={d.cta.freeClass}>
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-7">
            <BookingForm locale={locale} kind="free-training" />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <ul className="border-t border-sumi font-ui">
              {c.points.map((p) => (
                <li key={p} className="border-b border-rule py-2.5">
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-ink-soft">
              {c.orCall}{" "}
              <a href={dojo.phoneHref} className={linkClass}>
                {d.cta.call}: {dojo.phone}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="py-[var(--section)]"><div className="container-x max-w-[48rem]"><FirstSteps locale={locale} /></div></section>
      <div className="bg-washi-2">
        <ParentsBlock locale={locale} />
      </div>
      <AikidoWords locale={locale} />
      <div className="bg-washi-2">
        <FaqSection locale={locale} />
      </div>
      <FindUs locale={locale} />
    </>
  );
}
