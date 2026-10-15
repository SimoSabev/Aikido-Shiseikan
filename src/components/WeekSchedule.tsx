import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { ClassSlot } from "@/content/schedule";
import { classKinds, kindOf, restDays, slotId, slotsForDay, weekdays } from "@/content/schedule";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

const bookLabel = { bg: "Запази този час", en: "Book this class" } as const;

/** Every class in the timetable opens the free-class form with that class chosen. */
const bookHref = (locale: Locale, slot: ClassSlot) => `${localePath(locale, "/free-training")}?slot=${encodeURIComponent(slotId(slot))}`;

function Entry({ slot, locale }: { slot: ClassSlot; locale: Locale }) {
  const d = t(locale);
  const kind = kindOf(slot);
  const note = d.kinds[kind].note;
  return (
    <Link
      href={bookHref(locale, slot)}
      data-kind={kind}
      className="group grid min-h-[3.25rem] grid-cols-[10px_auto_1fr] items-center gap-x-4 py-2 transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.99] sm:grid-cols-[10px_9rem_1fr_auto]"
    >
      <span aria-hidden className="kind-square" />
      <time className="time-figure whitespace-nowrap">
        {slot.start} {locale === "bg" ? "до" : "to"} {slot.end}
      </time>
      <span className="leading-snug">
        <span className="font-medium">{d.kinds[kind].label}</span>
        {note && <span className="text-ink-soft">, {note}</span>}
      </span>
      <span className="col-span-full inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-ai max-sm:hidden sm:col-span-1">
        <span className="underline-offset-4 group-hover:underline">{bookLabel[locale]}</span>
        <ArrowRight size={16} weight="light" aria-hidden className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export function KindLegend({ locale, className = "" }: { locale: Locale; className?: string }) {
  const d = t(locale);
  return (
    <ul aria-label={locale === "bg" ? "Видове тренировки" : "Class types"} className={`flex flex-wrap gap-x-8 gap-y-2 text-[0.9375rem] text-ink-soft ${className}`}>
      {classKinds.map((k) => (
        <li key={k} data-kind={k} className="inline-flex items-center gap-2">
          <span aria-hidden className="kind-square" />
          {d.kinds[k].label}
          {d.kinds[k].note && `, ${d.kinds[k].note}`}
        </li>
      ))}
    </ul>
  );
}

/**
 * The week as an agenda: one ruled row per weekday, the classes as lines under it, each a 44px+
 * link that books itself. The kind colour is a 10px square beside a written label, never the cue.
 */
export function WeekSchedule({ locale }: { locale: Locale }) {
  const d = t(locale);

  return (
    <div>
      <ol className="timetable border-t border-sumi">
        {weekdays.map((day) => {
          const slots = slotsForDay(day);
          const isRest = restDays.includes(day);
          return (
            <li key={day} className="grid gap-x-8 gap-y-1 border-b border-rule py-3 md:grid-cols-[13rem_1fr] md:py-4">
              <p className={`pt-1 text-[clamp(1.25rem,1.1rem+0.6vw,1.625rem)] font-medium tracking-[-0.01em] ${isRest ? "text-ink-faint" : ""}`}>{d.days[day]}</p>
              {slots.length === 0 ? (
                <p className="flex min-h-11 items-center text-ink-faint">{d.rest}</p>
              ) : (
                <ul>
                  {slots.map((slot) => (
                    <li key={slot.start} className="border-rule [&:not(:first-child)]:border-t">
                      <Entry slot={slot} locale={locale} />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>
      <KindLegend locale={locale} className="mt-5" />
    </div>
  );
}
