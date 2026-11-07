"use client";

import { useEffect, useRef, useState } from "react";
import { kindOf, schedule } from "@/content/schedule";
import type { ClassKind } from "@/content/schedule";
import { weekCopy } from "@/content/week";
import { FILTER_KINDS, schedulePageCopy } from "@/content/schedule-page";
import type { ScheduleFilter } from "@/content/schedule-page";
import type { Locale } from "@/lib/site";
import { Mark } from "@/components/v25/Mark";
import { Week } from "@/components/v25/Week";

const FILTERS: readonly ScheduleFilter[] = ["all", "kids", "adults", "morning", "mixed"];
/** A class the new filter brings back rises this far, this long, one after another this far apart. */
const RISE_PX = 10;
const RISE_MS = 480;
const STEP_MS = 30;
/** the site's ease-out (--eo in v25/tokens.css) */
const EASE_OUT = "cubic-bezier(.16,1,.3,1)";
const RISE: Keyframe[] = [
  { opacity: 0, transform: `translateY(${RISE_PX}px)` },
  { opacity: 1, transform: "none" },
];

function countOf(filter: ScheduleFilter): number {
  return schedule.filter((slot) => FILTER_KINDS[filter].includes(kindOf(slot))).length;
}

/**
 * Classes that the new filter shows and the old one hid rise in, 30ms apart; never under reduced
 * motion. Returns the new animations, so a quick next tap can cancel them before starting its own.
 */
function riseIn(root: HTMLElement, from: ScheduleFilter, to: ScheduleFilter): Animation[] {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !Element.prototype.animate) return [];
  const added = FILTER_KINDS[to].filter((kind) => !FILTER_KINDS[from].includes(kind));
  if (!added.length) return [];
  const cards = root.querySelectorAll<HTMLElement>(added.map((kind: ClassKind) => `.cls[data-kind="${kind}"]`).join(","));
  return [...cards].flatMap((card, i) => {
    const item = card.parentElement;
    return item ? [item.animate(RISE, { duration: RISE_MS, delay: i * STEP_MS, easing: EASE_OUT, fill: "backwards" })] : [];
  });
}

/**
 * The full week with the audience filter. The filter only sets data-f on the
 * wrapper; p-schedule.css hides the other kinds and greys a day left without classes, so the week's
 * own today and next marks keep working. Without JavaScript the filter is hidden and every class shows.
 */
export function FilteredWeek({ locale }: { locale: Locale }) {
  const c = schedulePageCopy[locale];
  const kinds = weekCopy[locale].kinds;
  const [filter, setFilter] = useState<ScheduleFilter>("all");
  const [hasChosen, setHasChosen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const previous = useRef<ScheduleFilter>("all");
  const running = useRef<Animation[]>([]);

  useEffect(() => {
    if (root.current && previous.current !== filter) {
      running.current.forEach((animation) => animation.cancel());
      running.current = riseIn(root.current, previous.current, filter);
    }
    previous.current = filter;
  }, [filter]);

  const choose = (next: ScheduleFilter) => {
    setFilter(next);
    setHasChosen(true);
  };

  return (
    <div className="wf" data-f={filter} ref={root}>
      <div className="flt" role="group" aria-labelledby="flt-l">
        <span className="flt-l" id="flt-l">
          {c.filterLabel}
        </span>
        {FILTERS.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => choose(f)}>
            {f !== "all" && <Mark kind={f} />}
            {f === "all" ? c.all : kinds[f]}
          </button>
        ))}
      </div>
      <p className="sr" aria-live="polite">
        {hasChosen ? c.shown(countOf(filter)) : ""}
      </p>
      <Week locale={locale} />
    </div>
  );
}
