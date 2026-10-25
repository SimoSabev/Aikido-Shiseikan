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
    lead: "Първата тренировка е безплатна. За деца и възрастни, без опит и без специална подготовка. Елате, вижте залата и решете спокойно.",
    orCall: "Предпочитате да говорите?",
  },
  en: {
    title: "Book your free class",
    lead: "The first class is free. For children and adults, with no experience or special preparation. Come, see the dojo and decide in your own time.",
    orCall: "Prefer to talk?",
  },
} as const;

/**
 * Form first: a type-only head with the lead beside the title, then the form on the quieter paper
 * with what happens next beside it. Then parents, the words you will hear, questions, the way here.
 */
export function FreeTrainingPage({ locale }: Props) {
  const c = copy[locale];
  const d = t(locale);

  return (
    <>
      <PageHero title={c.title} lead={c.lead} isSplit />

      <section id="zapishi-se" className="scroll-mt-24 bg-band py-[var(--section)] text-on-band" aria-label={d.cta.freeClass}>
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-x-12">
          <div className="rounded-[var(--radius-s)] bg-card p-5 text-ink sm:p-8 lg:col-span-7">
            <BookingForm locale={locale} kind="free-training" />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <FirstSteps locale={locale} onBand />
            <p className="mt-6 text-on-band-soft">
              {c.orCall}{" "}
              <a href={dojo.phoneHref} className="inline-flex min-h-11 items-center font-semibold text-on-band underline underline-offset-4">
                {d.cta.call}: {dojo.phone}
              </a>
            </p>
          </div>
        </div>
      </section>

      <div className="bg-washi-2">
        <ParentsBlock locale={locale} />
      </div>
      <AikidoWords locale={locale} />
      <div className="bg-washi-2">
        <FaqSection locale={locale} className="py-[var(--section)]" />
      </div>
      <FindUs locale={locale} />
    </>
  );
}
