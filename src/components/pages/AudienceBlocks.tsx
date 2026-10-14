import { ChapterHead } from "@/components/ChapterHead";
import { kindDot } from "@/components/WeekSchedule";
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
  const c = homeContent[locale];
  const d = t(locale);

  return (
    <section className="bg-washi-2 py-[var(--major)]" aria-labelledby="audiences">
      <div className="container-x">
        <ChapterHead id="audiences" title={c.whoLabel} />
        <Reveal className="mt-[var(--s-7)] grid gap-10 md:grid-cols-3 md:gap-12">
          {c.audiences.map((a) => {
            const lines = a.kinds.flatMap((k) => timeLines(k, locale));
            return (
              <div key={a.id} id={a.id} className="scroll-mt-28 border-t border-sumi pt-5">
                <h3 className="text-h3">{a.title}</h3>
                <p className="mt-2 text-ink-soft">{a.sentence}</p>
                <ul className="mt-5 space-y-3">
                  {lines.map((line) => (
                    <li key={`${line.days} ${line.time}`} className="flex items-start gap-3">
                      <span className={`mt-[0.6rem] h-2.5 w-2.5 flex-none ${kindDot[line.kind]}`} aria-hidden />
                      <span>
                        <span className="block">
                          {line.days}, <span className="time-figure whitespace-nowrap">{line.time}</span>
                        </span>
                        {a.kinds.length > 1 && <span className="font-ui text-[0.9375rem] text-ink-soft">{d.kinds[line.kind].label}</span>}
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
