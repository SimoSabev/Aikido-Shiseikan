"use client";

import { useEffect, useRef, useState } from "react";
import { kindOf, schedule } from "@/content/schedule";
import type { ClassKind } from "@/content/schedule";
import { weekCopy } from "@/content/landing";
import { FILTER_KINDS, schedulePageCopy } from "@/content/schedule-page";
import type { ScheduleFilter } from "@/content/schedule-page";
import type { Locale } from "@/lib/site";
import { Week } from "@/components/v25/Week";

const FILTERS: readonly ScheduleFilter[] = ["all", "kids", "adults", "morning", "mixed"];
const RISE: Keyframe[] = [
  { opacity: 0, transform: "translateY(10px)" },
  { opacity: 1, transform: "none" },
];
const RISE_MS = 480;
const STEP_MS = 30;

function countOf(filter: ScheduleFilter): number {
  return schedule.filter((slot) => FILTER_KINDS[filter].includes(kindOf(slot))).length;
}

/** Classes that the new filter shows and the old one hid rise in, 30ms apart; never under reduced motion. */
function riseIn(root: HTMLElement, from: ScheduleFilter, to: ScheduleFilter) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !Element.prototype.animate) return;
  const added = FILTER_KINDS[to].filter((kind) => !FILTER_KINDS[from].includes(kind));
  if (!added.length) return;
  const cards = root.querySelectorAll<HTMLElement>(added.map((kind: ClassKind) => `.cls[data-kind="${kind}"]`).join(","));
  [...cards].forEach((card, i) => {
    card.parentElement?.animate(RISE, { duration: RISE_MS, delay: i * STEP_MS, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
  });
}

/**
 * The full week with the audience filter (concept 25 programa). The filter only sets data-f on the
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

  useEffect(() => {
    if (root.current && previous.current !== filter) riseIn(root.current, previous.current, filter);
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
            {f !== "all" && <i className={f === "adults" ? "mk" : `mk ${f}`} aria-hidden="true" />}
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
