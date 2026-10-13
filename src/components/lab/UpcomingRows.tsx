"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import { kindStyle } from "@/components/WeekSchedule";
import type { UpcomingClass } from "@/content/schedule";
import { kindOf, upcomingClasses } from "@/content/schedule";
import { t } from "@/lib/i18n";
import { bookHref } from "./parts";

const MINUTE = 60_000;
const d = t("bg");

function subscribe(onChange: () => void): () => void {
  const id = window.setInterval(onChange, MINUTE);
  return () => window.clearInterval(id);
}
const getSnapshot = () => Math.floor(Date.now() / MINUTE);
const getServerSnapshot = () => 0;

const row = "min-h-[4.75rem] border-t border-ink/12 first:border-t-0";

/** "Днес · сряда", "Утре · сряда", or the weekday. */
function whenLabel({ slot, daysAhead }: UpcomingClass): string {
  const day = d.days[slot.day].toLowerCase();
  if (daysAhead === 0) return `${d.next.today} · ${day}`;
  if (daysAhead === 1) return `${d.next.tomorrow} · ${day}`;
  return d.days[slot.day];
}

/**
 * The next classes as big tappable rows: when, time, kind. Every row opens the
 * sign-up form with that class chosen. Placeholder rows keep the box the same
 * height until the clock is read on the client.
 */
export function UpcomingRows({ count = 5 }: { count?: number }) {
  const minuteStamp = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (minuteStamp === 0) {
    return (
      <ul aria-hidden>
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className={row} />
        ))}
      </ul>
    );
  }

  const upcoming = upcomingClasses(new Date(minuteStamp * MINUTE), count);

  return (
    <ul>
      {upcoming.map((u, i) => {
        const kind = kindOf(u.slot);
        return (
          <li key={`${u.daysAhead}-${u.slot.start}`} className={row}>
            <Link
              href={bookHref(u.slot)}
              className="group relative flex h-full min-h-[4.75rem] items-center gap-4 px-5 py-3 transition-[background-color,scale] duration-150 ease-[var(--ease-out)] hover:bg-washi active:scale-[0.99]"
            >
              <span aria-hidden className={`absolute inset-y-0 left-0 w-1 ${kindStyle[kind].dot}`} />
              <span className="w-[5.8rem] flex-none font-display text-[1.6rem] font-semibold leading-none tracking-[-0.02em] tabular-nums">
                {u.slot.start}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.9rem] font-medium text-ink-soft first-letter:uppercase">{whenLabel(u)}</span>
                <span className="mt-0.5 flex items-center gap-2 font-semibold leading-tight">
                  <span className={`h-3 w-3 flex-none rounded-[2px] ${kindStyle[kind].dot}`} aria-hidden />
                  {d.kinds[kind].label}
                </span>
              </span>
              <CaretRight size={20} weight="bold" aria-hidden className="flex-none text-ink-faint transition-transform duration-150 group-hover:translate-x-0.5" />
              {i === 0 && <span className="sr-only">Най-близката тренировка</span>}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
