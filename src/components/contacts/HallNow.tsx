"use client";

import { Fragment } from "react";
import { contactsCopy } from "@/content/contacts";
import { weekCopy } from "@/content/landing";
import { kindOf } from "@/content/schedule";
import type { Locale } from "@/lib/site";
import { t } from "@/lib/i18n";
import { useNowMinute } from "@/lib/use-sofia-minute";
import { hallState } from "./hall-time";

/**
 * The live line beside the hall heading, in Europe/Sofia time: the classes still on today
 * ("в момента" for one under way), or the next class. Browser only; without JavaScript it is absent.
 */
export function HallNow({ locale }: { locale: Locale }) {
  const now = useNowMinute();
  const state = now ? hallState(now) : null;
  if (!state) return null;

  const c = contactsCopy[locale].live;
  const d = t(locale);
  const kinds = weekCopy[locale].kinds;
  const dayName = (day: keyof typeof d.days) => (locale === "bg" ? d.days[day].toLowerCase() : d.days[day]);

  return (
    <p className="h-now">
      <span className="h-now-l">{state.isToday ? c.today : c.next}</span>
      <span className="sr">: </span>
      <span className="h-now-c">
        {state.items.map(({ slot, isOn }, i) => {
          const kind = kindOf(slot);
          const when = state.daysAhead === 1 ? d.next.tomorrow : dayName(slot.day);
          const text = state.isToday ? `${slot.start} ${kinds[kind]}` : `${when}, ${slot.start}, ${kinds[kind]}`;
          return (
            <Fragment key={`${slot.day}-${slot.start}`}>
              {i > 0 && <span className="sr">, </span>}
              <span className="h-now-i" data-kind={kind}>
                {text}
                {isOn && (
                  <>
                    {" "}
                    <em>{c.now}</em>
                  </>
                )}
              </span>
            </Fragment>
          );
        })}
      </span>
    </p>
  );
}
