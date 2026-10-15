import { Check } from "@phosphor-icons/react/dist/ssr";
import { FindUs } from "@/components/FindUs";
import { AikidoWords, ParentsBlock } from "@/components/FirstTimeHelp";
import { BookingForm } from "@/components/booking/BookingForm";
import { PageHero } from "@/components/PageHero";
import { FaqSection } from "@/components/home/FaqSection";
import { FirstSteps } from "@/components/home/FirstSteps";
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
    photoAlt: "Жена и млад мъж упражняват хват за китка на татамито",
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
    photoAlt: "A woman and a young man practising a wrist grab on the tatami",
    points: [
      "No experience or special fitness needed",
      "Comfortable sportswear, no gi required",
      "For young children and adults",
      "We’ll call you to find a day that suits you",
    ],
    orCall: "Prefer to talk?",
  },
} as const;

export function FreeTrainingPage({ locale }: Props) {
  const c = copy[locale];
  const d = t(locale);

  return (
    <>
      <PageHero photo="adults-wrist-grab" alt={c.photoAlt} focus="object-[55%_45%]" title={c.title} lead={c.lead} />

      <section id="zapishi-se" className="scroll-mt-24 pb-16 md:pb-24" aria-label={d.cta.freeClass}>
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ul className="space-y-3">
              {c.points.map((p) => (
                <li key={p} className="flex gap-3 text-ink-soft">
                  <Check size={20} weight="bold" className="mt-1 flex-none text-ai" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
            <FirstSteps locale={locale} className="mt-10" />
            <p className="mt-8 text-ink-soft">
              {c.orCall}{" "}
              <a href={dojo.phoneHref} className="inline-block py-2 font-semibold text-ai underline underline-offset-4">
                {d.cta.call}: {dojo.phone}
              </a>
            </p>
          </div>
          <div className="lg:col-span-7">
            <BookingForm locale={locale} kind="free-training" />
          </div>
        </div>
      </section>

      <ParentsBlock locale={locale} />
      <AikidoWords locale={locale} />
      <FaqSection locale={locale} />
      <FindUs locale={locale} isCompact />
    </>
  );
}
