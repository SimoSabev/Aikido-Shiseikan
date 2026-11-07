"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { weekCopy } from "@/content/landing";
import { kindOf, schedule, slotId, slotsForDay, sofiaWeekday, weekdays } from "@/content/schedule";
import type { Locale } from "@/lib/site";
import { t } from "@/lib/i18n";
import { slotHref } from "@/lib/schedule-text";
import { useNowMinute } from "@/lib/use-sofia-minute";
import { hallState } from "./hall-time";

/** Each distinct start time is one row (r1..r4 in hall.css), so every hour sits level across the week. */
const STARTS = [...new Set(schedule.map((slot) => slot.start))].toSorted();
/** The classes in reading order, for the staggered entrance (--ci). */
const ORDER = weekdays.flatMap((day) => slotsForDay(day).map(slotId));

/**
 * The hall's quiet week (concept 25 `.h-wk`): seven columns, today on a soft plane, each class a link
 * to the form with that hour chosen; the class the live line names wears a thin ring. Marks are
 * browser only; the server HTML has every class and no marks.
 */
export function HallWeek({ locale, labelledBy }: { locale: Locale; labelledBy: string }) {
  const now = useNowMinute();
  const today = now ? sofiaWeekday(now) : null;
  const ringId = now ? hallState(now)?.ringId : undefined;
  const d = t(locale);
  const w = weekCopy[locale];

  return (
    <ol className="h-wk" aria-labelledby={labelledBy}>
      {weekdays.map((day) => {
        const slots = slotsForDay(day);
        const isToday = day === today;
        const classes = ["h-d", slots.length ? "" : "h-off", isToday ? "today" : ""].filter(Boolean).join(" ");
        return (
          <li key={day} className={classes} data-d={day}>
            <p className="h-dn">
              <span aria-hidden="true">{d.daysShort[day]}</span>
              <span className="sr">{d.days[day]}</span>
              <span className="h-td" hidden={!isToday}>
                {d.next.today}
              </span>
            </p>
            {slots.length ? (
              <ul>
                {slots.map((slot) => {
                  const id = slotId(slot);
                  const kind = kindOf(slot);
                  return (
                    <li key={id} className={`r${STARTS.indexOf(slot.start) + 1}`}>
                      <Link
                        className={id === ringId ? "h-c nx" : "h-c"}
                        data-kind={kind}
                        href={slotHref(locale, slot)}
                        style={{ "--ci": ORDER.indexOf(id) } as CSSProperties}
                      >
                        <span className="sr">{`${d.days[day]}, `}</span>
                        <b>{slot.start}</b>
                        <span className="h-k">{w.kinds[kind]}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="h-rest">{w.rest}</p>
            )}
          </li>
        );
      })}
    </ol>
  );
}
