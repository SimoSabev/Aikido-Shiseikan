"use client";

import Link from "next/link";
import type { ClassSlot, Weekday } from "@/content/schedule";
import { cancelledThisWeek, kindOf, nextClass, slotId, slotsForDay, sofiaWeekday, weekdays } from "@/content/schedule";
import { weekCopy } from "@/content/week";
import type { Locale } from "@/lib/site";
import { dayName, slotHref } from "@/lib/schedule-text";
import { useNowMinute } from "@/lib/use-now-minute";
import { Icon } from "./Icon";

type Props = {
  locale: Locale;
  /** the landing's five class days only (.week.c); the full week shows the rest days too */
  isCompact?: boolean;
};

type CardProps = { locale: Locale; slot: ClassSlot; isNext: boolean; isOff: boolean };

function ClassCard({ locale, slot, isNext, isOff }: CardProps) {
  const w = weekCopy[locale];
  const kind = kindOf(slot);
  return (
    <li>
      <Link
        className={isOff ? "cls off" : "cls"}
        href={slotHref(locale, slot)}
        data-d={slot.day}
        data-start={slot.start}
        data-kind={kind}
      >
        <span className="sr">{`${dayName(locale, slot.day)}, `}</span>
        <span className="nxm" hidden={!isNext}>
          {w.next}
        </span>
        <span className="ofm" hidden={!isOff}>
          {w.off}
        </span>
        <span className="t">
          {slot.start}
          <span className="te">{`${w.to} ${slot.end}`}</span>
        </span>
        <span className="chip">{w.kinds[kind]}</span>
        <span className="pick">
          {w.pick}
          <Icon name="arrow" />
        </span>
      </Link>
    </li>
  );
}

/**
 * The week: day columns of class cards in the four kind colours, each card a link to the form
 * with that class chosen. Today and the next class not yet started are marked in the browser, in
 * Europe/Sofia time, and so is a class the admin cancelled for its date in the coming week; the
 * server HTML has every class and no marks. The day names are h3, so the
 * section that holds the week gives it an h2.
 */
export function Week({ locale, isCompact = false }: Props) {
  const now = useNowMinute();
  const w = weekCopy[locale];
  const today: Weekday | null = now ? sofiaWeekday(now) : null;
  const next = now ? nextClass(now)?.slot : undefined;
  const off = now ? cancelledThisWeek(now) : null;

  return (
    <div className={isCompact ? "week c" : "week"}>
      {weekdays.map((day) => {
        const slots = slotsForDay(day);
        const isToday = day === today;
        const classes = ["day", slots.length ? "" : "rest", isToday ? "today" : ""].filter(Boolean).join(" ");
        return (
          <div key={day} className={classes} data-d={day}>
            <h3>
              {dayName(locale, day)}
              <span className="tdy" hidden={!isToday}>
                {w.today}
              </span>
            </h3>
            {slots.length ? (
              <ul>
                {slots.map((slot) => (
                  <ClassCard
                    key={slotId(slot)}
                    locale={locale}
                    slot={slot}
                    // past a long closure the next class is weeks ahead, not the card's date this week
                    isNext={slot === next && !off?.has(slotId(slot))}
                    isOff={off?.has(slotId(slot)) ?? false}
                  />
                ))}
              </ul>
            ) : (
              <p className="rest-t">{w.rest}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
