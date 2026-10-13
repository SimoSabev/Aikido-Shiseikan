import Image from "next/image";
import { LeadForm } from "@/components/LeadForm";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { photos } from "@/content/photos";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";
import { t } from "@/lib/i18n";

type Props = { locale: Locale };

const copy = {
  bg: {
    eyebrow: "Първата тренировка е безплатна",
    titleA: "Запишете се за",
    titleB: "безплатна тренировка",
    points: [
      "Без опит и без специална подготовка",
      "Удобни спортни дрехи, кимоно не е нужно",
      "За малки деца и възрастни",
      "Ще ви се обадим, за да изберем удобен ден",
    ],
    orCall: "Предпочитате да говорите?",
    photoAlt: "Детската група на Шисейкан със сенсей Гетов",
  },
  en: {
    eyebrow: "Your first class is free",
    titleA: "Book your",
    titleB: "free class",
    points: [
      "No experience or special fitness needed",
      "Comfortable sportswear, no gi required",
      "For young children and adults",
      "We’ll call you to find a day that suits you",
    ],
    orCall: "Prefer to talk?",
    photoAlt: "Shiseikan children’s group with Sensei Getov",
  },
} as const;

export function FreeTrainingPage({ locale }: Props) {
  const c = copy[locale];
  const d = t(locale);
  return (
    <section className="relative isolate overflow-hidden pb-[var(--section)] pt-[calc(var(--header-h)+3rem)]">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow">{c.eyebrow}</p>
          <h1 className="mt-6 text-h1">
            {c.titleA} {c.titleB}
          </h1>
          <ul className="mt-8 space-y-3">
            {c.points.map((p) => (
              <li key={p} className="flex gap-3 text-ink-soft">
                <Check size={20} weight="bold" className="mt-1 flex-none text-ai" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
          <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-[var(--radius-l)] lg:block">
            <Image src={photos["kids-group-sensei"].src} alt={c.photoAlt} fill sizes="40vw" className="object-cover" />
          </div>
        </div>
        <div className="lg:col-span-7">
          <LeadForm locale={locale} kind="free-training" />
          <p className="mt-6 text-center text-ink-soft">
            {c.orCall}{" "}
            <a href={dojo.phoneHref} className="font-semibold text-tide-deep underline underline-offset-4">
              {d.cta.call}: {dojo.phone}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
