"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import type { ClassSlot } from "@/content/schedule";
import { kindOf, schedule, slotId, slotsForDay, sofiaWeekday, weekdays } from "@/content/schedule";
import { weekCopy } from "@/content/week";
import type { Locale } from "@/lib/site";
import { t } from "@/lib/i18n";
import { dayName, slotHref } from "@/lib/schedule-text";
import { useNowMinute } from "@/lib/use-now-minute";
import { hallState } from "./hall-time";

/** Each distinct start time is one row, so every hour sits level across the week. */
const STARTS = [...new Set(schedule.map((slot) => slot.start))].toSorted();
/** hall.css places rows r1..r4 only; a fifth start time needs a .h-d li.r5 rule there first. */
const CSS_ROWS = 4;
if (STARTS.length > CSS_ROWS) {
  throw new Error(`HallWeek: ${STARTS.length} start times, but hall.css has rows r1..r${CSS_ROWS} only`);
}
/** A day's column ends under its last class (or its rest-day line), so a short day keeps a short plane. */
function rowSpan(slots: readonly ClassSlot[]): CSSProperties {
  const lastRow = Math.max(1, ...slots.map((slot) => STARTS.indexOf(slot.start) + 1));
  return { "--span": lastRow + 1 } as CSSProperties;
}
/** The classes in reading order, for the staggered entrance (--ci). */
const ORDER = weekdays.flatMap((day) => slotsForDay(day).map(slotId));

/**
 * The hall's quiet week (`.h-wk`): seven columns, today on a soft plane, each class a link to the
 * form with that hour chosen; the next class not yet started (the one the week marks "Следваща")
 * wears a thin ring. Marks are browser only; the server HTML has every class and no marks.
 */
export function HallWeek({ locale, labelledBy }: { locale: Locale; labelledBy: string }) {
  const now = useNowMinute();
  const today = now ? sofiaWeekday(now) : null;
  const ringId = now ? hallState(now)?.ringId : undefined;
  const short = t(locale).daysShort;
  const w = weekCopy[locale];

  return (
    <ol className="h-wk" aria-labelledby={labelledBy}>
      {weekdays.map((day) => {
        const slots = slotsForDay(day);
        const isToday = day === today;
        const classes = ["h-d", slots.length ? "" : "h-off", isToday ? "today" : ""].filter(Boolean).join(" ");
        return (
          <li key={day} className={classes} data-d={day} style={rowSpan(slots)}>
            <p className="h-dn">
              <span aria-hidden="true">{short[day]}</span>
              <span className="sr">{dayName(locale, day)}</span>
              <span className="h-td" hidden={!isToday}>
                {w.today}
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
                        <span className="sr">{`${dayName(locale, day)}, `}</span>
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
