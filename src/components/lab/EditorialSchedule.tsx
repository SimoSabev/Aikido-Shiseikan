import Link from "next/link";
import { kindOf, restDays, slotId, slotsForDay, weekdays } from "@/content/schedule";
import { t } from "@/lib/i18n";
import { KindKey, bookHref } from "./parts";

const d = t("bg");

/**
 * The week as a typographic list: weekday in text, times in the display face,
 * a small coloured square and the kind's name after each. No boxes, no fills.
 * Every time books that class.
 */
export function EditorialSchedule() {
  return (
    <ol className="border-t-2 border-ink">
      {weekdays.map((day) => {
        const slots = slotsForDay(day);
        return (
          <li key={day} className="grid grid-cols-[6.6rem_1fr] gap-x-4 border-b border-ink/20 py-4 sm:grid-cols-[9.5rem_1fr] sm:py-5">
            <span className={`pt-2 font-semibold ${restDays.includes(day) ? "text-ink-faint" : "text-ink"}`}>{d.days[day]}</span>
            {slots.length === 0 ? (
              <span className="pt-2 text-ink-faint">{d.rest}</span>
            ) : (
              <ul>
                {slots.map((slot) => (
                  <li key={slotId(slot)}>
                    <Link
                      href={bookHref(slot)}
                      className="group flex min-h-12 flex-wrap items-baseline gap-x-5 gap-y-0 py-1 transition-colors duration-150 hover:text-ai"
                    >
                      <time className="font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.5rem)] font-semibold leading-none tracking-[-0.03em] tabular-nums underline-offset-[0.25em] group-hover:underline">
                        {slot.start}
                      </time>
                      <KindKey kind={kindOf(slot)} className="text-[0.98rem]" />
                      <span className="text-[0.9rem] tabular-nums text-ink-faint">до {slot.end}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ol>
  );
}
