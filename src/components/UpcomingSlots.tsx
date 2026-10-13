"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { kindOf, slotId, upcomingClasses } from "@/content/schedule";
import type { UpcomingClass } from "@/content/schedule";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { kindStyle } from "./WeekSchedule";

type Props = { locale: Locale; count?: number };

const MINUTE = 60_000;

function subscribe(onChange: () => void): () => void {
  const id = window.setInterval(onChange, MINUTE);
  return () => window.clearInterval(id);
}
const getSnapshot = () => Math.floor(Date.now() / MINUTE);
const getServerSnapshot = () => 0;

const grid = "grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:grid-cols-3";
/** Same box for the placeholder and the real cell, so nothing jumps on hydration. */
const cell = "relative min-h-[7rem] rounded-[var(--radius-s)] bg-white ring-1 ring-ink/10";
/** Phones show two classes so the CTA stays near the fold. */
const hideOnPhone = (i: number) => (i > 1 ? "max-sm:hidden" : "");

/** "Днес · сряда", "Утре · сряда", or the weekday: the day is never lost behind a relative word. */
function whenLabel(locale: Locale, { slot, daysAhead }: UpcomingClass): string {
  const d = t(locale);
  const day = locale === "bg" ? d.days[slot.day].toLowerCase() : d.days[slot.day];
  if (daysAhead === 0) return `${d.next.today} · ${day}`;
  if (daysAhead === 1) return `${d.next.tomorrow} · ${day}`;
  return d.days[slot.day];
}

/**
 * The dojo's real week as part of the hero's call to action: the next classes
 * that can still be joined, each marked with its timetable colour, each opening
 * the sign-up form with that class preselected.
 */
export function UpcomingSlots({ locale, count = 3 }: Props) {
  const d = t(locale);
  const minuteStamp = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (minuteStamp === 0) {
    return (
      <ul className={grid} aria-hidden>
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className={`${cell} ${hideOnPhone(i)}`} />
        ))}
      </ul>
    );
  }

  const upcoming = upcomingClasses(new Date(minuteStamp * MINUTE), count);

  return (
    <ul className={grid}>
      {upcoming.map((u, i) => {
        const k = kindOf(u.slot);
        const href = `${localePath(locale, "/free-training")}?slot=${encodeURIComponent(slotId(u.slot))}`;
        return (
          <li key={slotId(u.slot)} className={hideOnPhone(i)}>
            <Link
              href={href}
              className={`${cell} flex h-full select-none flex-col px-4 pb-3 pt-4 transition-[background-color,scale] duration-150 ease-[var(--ease-out)] hover:bg-washi active:scale-[0.98]`}
            >
              <span aria-hidden className={`absolute inset-x-0 top-0 h-1 rounded-t-[var(--radius-s)] ${kindStyle[k].dot}`} />
              <span className="text-[0.8rem] font-medium text-ink-soft first-letter:uppercase">{whenLabel(locale, u)}</span>
              <span className="mt-1 font-display text-[clamp(1.45rem,1.2rem+0.8vw,1.85rem)] font-semibold leading-none tracking-[-0.02em] text-sumi tabular-nums">
                {u.slot.start}
              </span>
              <span className="mt-2 text-[0.85rem] font-semibold leading-tight text-ink [overflow-wrap:anywhere]">{d.kinds[k].label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
