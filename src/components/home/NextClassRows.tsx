"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { UpcomingClass } from "@/content/schedule";
import { kindOf, slotId } from "@/content/schedule";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { nextPerAudience } from "./nextRows";

const MINUTE = 60_000;

function subscribe(onChange: () => void): () => void {
  const id = window.setInterval(onChange, MINUTE);
  return () => window.clearInterval(id);
}
const getSnapshot = () => Math.floor(Date.now() / MINUTE);
/** 0 on the server and during hydration: the clock is only read after mount. */
const getServerSnapshot = () => 0;

/**
 * One ruled line tall enough for a thumb; the placeholder uses the same height so nothing jumps.
 * The placeholder and the real rows share keys (the index) and classes, so React keeps the same
 * <li> nodes at hydration.
 */
const rowBox = "min-h-14 border-t border-rule last:border-b";

/** "Днес · сряда", "Утре · сряда", or the weekday: the day is never lost behind a relative word. */
function whenLabel(locale: Locale, { slot, daysAhead }: UpcomingClass): string {
  const d = t(locale);
  const day = locale === "bg" ? d.days[slot.day].toLowerCase() : d.days[slot.day];
  if (daysAhead === 0) return `${d.next.today} · ${day}`;
  if (daysAhead === 1) return `${d.next.tomorrow} · ${day}`;
  return d.days[slot.day];
}

/**
 * The next class for each audience as plain ruled lines: a 3px seal mark, the time, the kind of
 * class. No chevrons, no boxes. Every line opens the sign-up form with that class chosen (?slot=).
 */
export function NextClassRows({ locale }: { locale: Locale }) {
  const d = t(locale);
  const minuteStamp = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const rows = minuteStamp === 0 ? undefined : nextPerAudience(new Date(minuteStamp * MINUTE));

  return (
    <div>
      <ul aria-hidden={!rows} className={rows ? "" : "next-placeholder"}>
        {(rows ?? [undefined, undefined, undefined]).map((u, i) => (
          <li key={i} className={rowBox}>
            {u && (
              <Link
                href={`${localePath(locale, "/free-training")}?slot=${encodeURIComponent(slotId(u.slot))}`}
                className="group flex min-h-14 items-center gap-4 py-2 transition-[scale] duration-150 ease-[var(--ease-out)] active:scale-[0.99]"
              >
                <span aria-hidden className="h-8 w-[3px] flex-none bg-hanko" />
                <time className="time-figure min-w-[4.25rem] flex-none font-display text-[1.625rem] leading-none">{u.slot.start}</time>
                <span className="min-w-0 font-ui leading-tight">
                  <span className="block font-semibold underline-offset-4 group-hover:underline">{d.kinds[kindOf(u.slot)].label}</span>
                  <span className="block text-[0.9375rem] text-ink-soft first-letter:uppercase">{whenLabel(locale, u)}</span>
                </span>
              </Link>
            )}
          </li>
        ))}
      </ul>
      {!rows && (
        <noscript>
          <Link href={localePath(locale, "/програма")} className="inline-flex min-h-11 items-center font-ui font-semibold text-ai underline underline-offset-4">
            {d.cta.seeSchedule}
          </Link>
        </noscript>
      )}
    </div>
  );
}
