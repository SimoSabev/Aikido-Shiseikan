import Link from "next/link";
import type { ClassKind, ClassSlot } from "@/content/schedule";
import { classKinds, kindOf, restDays, slotAt, slotId, slotsForDay, startTimes, weekdays } from "@/content/schedule";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { buttonClass } from "./ui";
import { InkFill, Reveal } from "./motion/Reveal";

type Props = {
  locale: Locale;
  /** Show the "first class is free" footer with CTA. */
  withCta?: boolean;
};

/**
 * One colour per kind of class, the same everywhere on the site.
 * block: light tint + near-black text + strong top band (timetable)
 * dot:   the strong colour alone (swatches, bands)
 * pill:  strong fill for small labels
 */
export const kindStyle: Record<ClassKind, { block: string; dot: string; pill: string }> = {
  kids: { block: "bg-kids-tint border-t-4 border-kids", dot: "bg-kids", pill: "bg-kids text-white" },
  morning: { block: "bg-morning-tint border-t-4 border-morning", dot: "bg-morning", pill: "bg-morning text-ink" },
  adults: { block: "bg-adults-tint border-t-4 border-adults", dot: "bg-adults", pill: "bg-adults text-white" },
  family: { block: "bg-family-tint border-t-4 border-family", dot: "bg-family", pill: "bg-family text-white" },
};

/** Every class in the timetable opens the free-class form with that class chosen. */
const bookHref = (locale: Locale, slot: ClassSlot) => `${localePath(locale, "/free-training")}?slot=${encodeURIComponent(slotId(slot))}`;
const linkFeel = "transition-[background-color,scale] duration-150 ease-[var(--ease-out)] hover:bg-white/55 active:scale-[0.98]";

function Legend({ locale }: { locale: Locale }) {
  const d = t(locale);
  return (
    <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4" aria-label={locale === "bg" ? "Видове тренировки" : "Class types"}>
      {classKinds.map((k) => (
        <li key={k} className="flex items-start gap-3">
          <span className={`mt-1 h-3.5 w-3.5 flex-none rounded-[2px] ${kindStyle[k].dot}`} aria-hidden />
          <span className="leading-tight">
            <span className="block font-semibold">{d.kinds[k].label}</span>
            <span className="text-sm text-ink-faint">{d.kinds[k].hint}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Block({ slot, locale, index }: { slot: ClassSlot; locale: Locale; index: number }) {
  const d = t(locale);
  const k = kindOf(slot);
  return (
    <InkFill index={index} className={`h-full rounded-[var(--radius-s)] text-ink ${kindStyle[k].block}`}>
      <Link href={bookHref(locale, slot)} className={`flex h-full flex-col justify-between px-3 py-2.5 ${linkFeel}`}>
        <span className="leading-none">
          <time className="block font-display text-[1.45rem] font-semibold tabular-nums tracking-[-0.02em]">{slot.start}</time>
          <span className="mt-1.5 block text-[0.88rem] font-medium tabular-nums text-ink-soft">
            {locale === "bg" ? "до" : "to"} {slot.end}
          </span>
        </span>
        <span className="mt-2 text-[0.9rem] font-semibold leading-snug">{d.kinds[k].label}</span>
      </Link>
    </InkFill>
  );
}

export function WeekSchedule({ locale, withCta = false }: Props) {
  const d = t(locale);
  const times = startTimes();

  return (
    <div>
      <Legend locale={locale} />

      {/* Desktop / tablet: week × time matrix */}
      <div className="mt-10 hidden overflow-hidden rounded-[var(--radius-l)] bg-white ring-1 ring-ink/8 md:block">
        <table className="w-full table-fixed border-collapse">
          <caption className="sr-only">{locale === "bg" ? "Седмична програма" : "Weekly schedule"}</caption>
          <thead>
            <tr>
              <th scope="col" className="w-20 p-4 text-left text-sm font-medium text-ink-faint">
                <span className="sr-only">{locale === "bg" ? "Час" : "Time"}</span>
              </th>
              {weekdays.map((day) => (
                <th
                  key={day}
                  scope="col"
                  className={`p-4 text-left text-[0.95rem] font-bold ${restDays.includes(day) ? "text-ink-faint" : "text-ink"}`}
                >
                  <span className="lg:hidden">{d.daysShort[day]}</span>
                  <span className="hidden lg:inline">{d.days[day]}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {times.map((time, row) => (
              <tr key={time} className="border-t border-ink/6">
                <th scope="row" className="p-4 text-left align-top text-[0.95rem] font-bold tabular-nums text-ink-soft">
                  {time}
                </th>
                {weekdays.map((day, col) => {
                  const slot = slotAt(day, time);
                  const isRest = restDays.includes(day);
                  return (
                    <td key={day} className={`h-[7.5rem] p-1.5 align-top ${isRest ? "bg-washi" : ""}`}>
                      {slot ? (
                        <Block slot={slot} locale={locale} index={row * 2 + col} />
                      ) : isRest && time === times[0] ? (
                        <span className="block p-3 text-sm text-ink-faint">{d.rest}</span>
                      ) : null}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phone: one card per day; the day stacks above its classes on narrow screens */}
      <ol className="mt-8 space-y-2 md:hidden">
        {weekdays.map((day) => {
          const slots = slotsForDay(day);
          return (
            <li key={day} className="flex flex-col gap-2 rounded-[var(--radius-m)] bg-white p-3 ring-1 ring-ink/8 min-[400px]:flex-row min-[400px]:gap-3">
              <span className="min-w-0 text-[0.92rem] font-semibold min-[400px]:w-[5.6rem] min-[400px]:flex-none min-[400px]:pt-2">{d.days[day]}</span>
              {slots.length === 0 ? (
                <span className="text-sm text-ink-faint min-[400px]:py-2">{d.rest}</span>
              ) : (
                <ul className="grid min-w-0 flex-1 gap-1.5">
                  {slots.map((slot, i) => (
                    <li key={`${slot.start}-${slot.group}`}>
                      <InkFill index={i} className={`rounded-[var(--radius-s)] text-ink ${kindStyle[kindOf(slot)].block}`}>
                        <Link href={bookHref(locale, slot)} className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 py-2 ${linkFeel}`}>
                          <span className="whitespace-nowrap tabular-nums">
                            <span className="font-display text-[1.2rem] font-semibold tracking-[-0.02em]">{slot.start}</span>
                            <span className="ml-1.5 text-[0.88rem] text-ink-soft">
                              {locale === "bg" ? "до" : "to"} {slot.end}
                            </span>
                          </span>
                          <span className="text-right text-[0.88rem] font-semibold leading-tight">{d.kinds[kindOf(slot)].label}</span>
                        </Link>
                      </InkFill>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>

      {withCta && (
        <Reveal className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[var(--radius-l)] bg-sumi p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <p className="max-w-xl text-lg">
            {locale === "bg"
              ? "Изберете час от програмата. Първата тренировка е безплатна, без значение коя група."
              : "Pick any class from the schedule. Your first class is free, whichever group you choose."}
          </p>
          <Link href={localePath(locale, "/free-training")} className={buttonClass("primary", "flex-none")}>
            {d.cta.freeClass}
          </Link>
        </Reveal>
      )}
    </div>
  );
}
