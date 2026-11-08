"use client";

import { Fragment } from "react";
import { contactsCopy } from "@/content/contacts";
import { kindOf } from "@/content/schedule";
import { weekCopy } from "@/content/week";
import type { Locale } from "@/lib/site";
import { whenLabel } from "@/lib/schedule-text";
import { useNowMinute } from "@/lib/use-now-minute";
import { hallState } from "./hall-time";

/**
 * The live line beside the hall heading, in Europe/Sofia time: the classes still on today
 * ("в момента" for one under way), or the next class. Browser only; without JavaScript its place stays empty.
 */
export function HallNow({ locale }: { locale: Locale }) {
  const now = useNowMinute();
  const state = now ? hallState(now) : null;
  // The server and a page without JavaScript keep the line's place empty, so filling it moves nothing (hall.css).
  if (!state) return <p className="h-now" aria-hidden="true" />;

  const c = contactsCopy[locale].live;
  const kinds = weekCopy[locale].kinds;

  return (
    <p className="h-now">
      <span className="h-now-l">{state.isToday ? c.today : c.next}</span>
      <span className="sr">: </span>
      <span className="h-now-c">
        {state.items.map(({ slot, isOn }, i) => {
          const kind = kindOf(slot);
          const text = state.isToday ? `${slot.start} ${kinds[kind]}` : whenLabel(locale, { slot, daysAhead: state.daysAhead, date: state.date });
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
