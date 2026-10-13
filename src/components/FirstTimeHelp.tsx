import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";
import { timeLines } from "@/lib/schedule-text";

/**
 * Two short helpers for first-time visitors on /free-training.
 * Every line is already published on the site (hero sub, path-to-harmony text,
 * first-class steps) or comes from the timetable data. Nothing about age range,
 * group size, safety or watching a class is stated: those are open (dojo/open-questions.md Q12, Q16, Q23, Q24).
 */
const copy = {
  bg: {
    parentsTitle: "Ако водите дете",
    sunday: "Малките деца тренират заедно с възрастните",
    kids: "Детската група тренира",
    sensei: "Деца и възрастни тренират със Сенсей Тодор Гетов, VI дан Айкикай.",
    noCompetition: "Обучението не акцентува към боя и състезателния принцип.",
    free: "Първата тренировка е безплатна.",
    ask: "За възрастта на детето, наблюдаването на тренировката и безопасността се обадете на",
    wordsTitle: "Какво е айкидо и какво ще чуете",
    what: "Айкидо е традиционно японско бойно изкуство, създадено от О’Сенсей Морихей Уешиба. Започвате с основите: стойка, движение и безопасно падане, и тренирате заедно с партньор.",
    words: [
      ["Доджо", "залата, в която се тренира"],
      ["Татами", "постелката, на която се тренира"],
      ["Сенсей", "учителят"],
      ["Укеми", "безопасното падане и приемането на техниката"],
      ["Сейза", "традиционният седеж на колене"],
      ["Кимоно", "тренировъчното облекло; за първата тренировка не е нужно"],
    ],
  },
  en: {
    parentsTitle: "If you bring a child",
    sunday: "Young children train together with the adults",
    kids: "The children’s group trains",
    sensei: "Children and adults train with Sensei Todor Getov, 6th Dan Aikikai.",
    noCompetition: "Training does not emphasise fighting or competition.",
    free: "The first class is free.",
    ask: "For your child’s age, watching a class and safety, please call",
    wordsTitle: "What aikido is, and the words you will hear",
    what: "Aikido is a traditional Japanese martial art created by O’Sensei Morihei Ueshiba. You start with the basics: posture, movement and safe falling, and you train with a partner.",
    words: [
      ["Dojo", "the hall where we train"],
      ["Tatami", "the mat we train on"],
      ["Sensei", "the teacher"],
      ["Ukemi", "falling safely and receiving a technique"],
      ["Seiza", "the traditional kneeling sit"],
      ["Gi", "the training uniform; not needed for your first class"],
    ],
  },
} as const;

export function ParentsBlock({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const kids = timeLines("kids", locale)[0];
  const family = timeLines("family", locale)[0];
  const midSentence = (days: string) => (locale === "bg" ? days.charAt(0).toLowerCase() + days.slice(1) : days);

  return (
    <section className="pb-16 md:pb-24" aria-labelledby="parents">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <h2 id="parents" className="text-h2 lg:col-span-4">
          {c.parentsTitle}
        </h2>
        <div className="lg:col-span-8">
          <ul className="max-w-[62ch] divide-y divide-ink/15 border-y border-ink/25">
            <li className="py-3">
              {c.kids}: <strong className="font-semibold">{midSentence(kids.days)}, {kids.time}</strong>.
            </li>
            <li className="py-3">
              {c.sunday}: <strong className="font-semibold">{midSentence(family.days)}, {family.time}</strong>.
            </li>
            <li className="py-3">{c.sensei}</li>
            <li className="py-3">{c.noCompetition}</li>
            <li className="py-3">{c.free}</li>
          </ul>
          <p className="mt-6 max-w-[62ch] text-ink-soft">
            {c.ask}{" "}
            <a href={dojo.phoneHref} className="inline-block py-2 font-semibold text-ai underline underline-offset-4">
              {dojo.phone}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

export function AikidoWords({ locale }: { locale: Locale }) {
  const c = copy[locale];

  return (
    <section className="pb-16 md:pb-24" aria-labelledby="words">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <h2 id="words" className="text-h2 lg:col-span-4">
          {c.wordsTitle}
        </h2>
        <div className="lg:col-span-8">
          <p className="max-w-[62ch] text-lead text-ink-soft">{c.what}</p>
          <dl className="mt-8 max-w-[62ch] divide-y divide-ink/15 border-y border-ink/25">
            {c.words.map(([word, meaning]) => (
              <div key={word} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="font-semibold">{word}</dt>
                <dd className="text-ink-soft">{meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
