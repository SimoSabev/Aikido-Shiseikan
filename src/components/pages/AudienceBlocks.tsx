import { kindStyle } from "@/components/WeekSchedule";
import { Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";
import { timeLines } from "@/lib/schedule-text";
import { t } from "@/lib/i18n";

const oneHour = {
  bg: "Всяка тренировка е един час.",
  en: "Every class lasts one hour.",
} as const;

/**
 * Deca, Vazrastni, Semeyno: who trains when. Titles and sentences come from the
 * home content, the times from schedule.ts, so nothing here is a second copy.
 * OWNER-CONFIRM (Q12): ages per group are not printed.
 */
export function AudienceBlocks({ locale }: { locale: Locale }) {
  const audiences = homeContent[locale].audiences;
  const d = t(locale);

  return (
    <section className="bg-white py-14 md:py-20" aria-label={homeContent[locale].whoLabel}>
      <div className="container-x">
        <Reveal className="grid gap-10 md:grid-cols-3 md:gap-12">
          {audiences.map((a) => {
            const lines = a.kinds.flatMap((k) => timeLines(k, locale));
            return (
              <div key={a.id} id={a.id} className="scroll-mt-28 border-t border-ink/25 pt-5">
                <h2 className="text-h3">{a.title}</h2>
                <p className="mt-2 text-ink-soft">{a.sentence}</p>
                <ul className="mt-5 space-y-3">
                  {lines.map((line) => (
                    <li key={`${line.days} ${line.time}`} className="flex items-start gap-3">
                      <span className={`mt-[0.45rem] h-3 w-3 flex-none rounded-[2px] ${kindStyle[line.kind].dot}`} aria-hidden />
                      <span>
                        <span className="block font-semibold">
                          {line.days},{" "}
                          <span className="whitespace-nowrap tabular-nums">{line.time}</span>
                        </span>
                        {a.kinds.length > 1 && <span className="text-sm text-ink-soft">{d.kinds[line.kind].label}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </Reveal>
        <p className="mt-10 text-ink-soft">{oneHour[locale]}</p>
      </div>
    </section>
  );
}
