import Link from "next/link";
import type { ClassKind, ClassSlot } from "@/content/schedule";
import { classKinds, kindOf, restDays, slotId, slotsForDay, weekdays } from "@/content/schedule";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

/**
 * One colour per kind of class, the same everywhere on the site. It only ever appears as a
 * 10px square beside the class name: the label always sits next to it, colour is never the cue.
 */
export const kindDot: Record<ClassKind, string> = {
  kids: "bg-kids",
  morning: "bg-morning",
  adults: "bg-adults",
  family: "bg-family",
};

/** Every class in the timetable opens the free-class form with that class chosen. */
const bookHref = (locale: Locale, slot: ClassSlot) => `${localePath(locale, "/free-training")}?slot=${encodeURIComponent(slotId(slot))}`;

function Entry({ slot, locale }: { slot: ClassSlot; locale: Locale }) {
  const d = t(locale);
  const kind = kindOf(slot);
  return (
    <Link
      href={bookHref(locale, slot)}
      className="group inline-flex min-h-11 max-w-full flex-wrap items-center gap-x-3 gap-y-1 py-1 transition-[translate,scale] duration-150 ease-[var(--ease-out)] active:scale-[0.98]"
    >
      <span aria-hidden className={`h-2.5 w-2.5 flex-none ${kindDot[kind]}`} />
      <time className="time-figure whitespace-nowrap font-serif text-[1.625rem] leading-none">{slot.start}</time>
      <span className="min-w-[7rem] flex-1 basis-0 font-ui leading-tight">
        <span className="block font-semibold underline-offset-4 group-hover:underline">{d.kinds[kind].label}</span>
        <span className="block text-[0.9375rem] text-ink-soft">
          {locale === "bg" ? "до" : "to"} {slot.end}
        </span>
      </span>
    </Link>
  );
}

function Legend({ locale }: { locale: Locale }) {
  const d = t(locale);
  return (
    <ul aria-label={locale === "bg" ? "Видове тренировки" : "Class types"} className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-ui text-[0.9375rem] text-ink-soft">
      {classKinds.map((k) => (
        <li key={k} className="inline-flex items-center gap-2">
          <span aria-hidden className={`h-2.5 w-2.5 flex-none ${kindDot[k]}`} />
          {d.kinds[k].label}
        </li>
      ))}
    </ul>
  );
}

/**
 * The week as a printed notice: one ruled row per weekday, the day in small capitals, the classes
 * inline after it. No fills, no tiles. Every class is a 44px link that books itself.
 */
export function WeekSchedule({ locale }: { locale: Locale }) {
  const d = t(locale);

  return (
    <div>
      <ol className="timetable border-y border-sumi">
        {weekdays.map((day) => {
          const slots = slotsForDay(day);
          return (
            <li key={day} className="grid gap-x-8 gap-y-1 border-t border-rule py-3 first:border-t-0 sm:grid-cols-[9rem_1fr] sm:items-center">
              <p className={`small-caps font-serif text-[1.0625rem] font-semibold ${restDays.includes(day) ? "text-ink-faint" : ""}`}>{d.days[day]}</p>
              {slots.length === 0 ? (
                <p className="min-h-11 content-center italic text-ink-faint">{d.rest}</p>
              ) : (
                <ul className="flex flex-wrap gap-x-10 gap-y-1">
                  {slots.map((slot) => (
                    <li key={`${slot.start}-${slot.group}`}>
                      <Entry slot={slot} locale={locale} />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>
      <Legend locale={locale} />
    </div>
  );
}
