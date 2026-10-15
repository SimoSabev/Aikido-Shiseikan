"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useSyncExternalStore } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { UpcomingClass } from "@/content/schedule";
import { kindOf, slotId } from "@/content/schedule";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { nextPerAudience } from "./nextRows";

const MINUTE = 60_000;
const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, MINUTE);
  return () => window.clearInterval(id);
};
const getSnapshot = () => Math.floor(Date.now() / MINUTE);
/** 0 on the server and during hydration: the clock is only read after mount. */
const getServerSnapshot = () => 0;

/** "днес, вторник", "утре, вторник" or the weekday: the day is never lost behind a relative word. */
function whenLabel(locale: Locale, { slot, daysAhead }: UpcomingClass): string {
  const d = t(locale);
  const day = locale === "bg" ? d.days[slot.day].toLowerCase() : d.days[slot.day];
  if (daysAhead === 0) return `${d.next.today}, ${day}`;
  if (daysAhead === 1) return `${d.next.tomorrow}, ${day}`;
  return day;
}

/**
 * The next class for each audience (children, adults, the mixed Sunday class), read from the
 * timetable in the visitor's browser. Each row opens the form with that class chosen (?slot=).
 * Server HTML and the first client render show placeholders of the same height, so nothing jumps;
 * without JS the placeholders hide and a schedule link shows. Styled through the nx-* classes.
 */
export function NextClasses({ locale, className = "", limit = 3 }: { locale: Locale; className?: string; limit?: number }) {
  const d = t(locale);
  const stamp = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const rows = stamp === 0 ? undefined : nextPerAudience(new Date(stamp * MINUTE)).slice(0, limit);

  return (
    <div className={`nx ${className}`}>
      <ul aria-hidden={!rows} className={rows ? "nx-list" : "nx-list next-placeholder"}>
        {(rows ?? Array.from({ length: limit }, () => undefined)).map((u, i) => (
          <li key={i} className="nx-row" style={{ "--i": i } as CSSProperties} data-kind={u ? kindOf(u.slot) : undefined}>
            {u && (
              <Link href={`${localePath(locale, "/free-training")}?slot=${encodeURIComponent(slotId(u.slot))}`} className="nx-link">
                <span aria-hidden className="nx-key" />
                <time className="nx-time">{u.slot.start}</time>
                <span className="nx-text">
                  <span className="nx-kind">{d.kinds[kindOf(u.slot)].label}</span>
                  <span className="nx-when">{whenLabel(locale, u)}</span>
                </span>
                <ArrowRight aria-hidden size={18} weight="light" className="nx-arrow" />
              </Link>
            )}
          </li>
        ))}
      </ul>
      <noscript>
        <Link href={localePath(locale, "/програма")} className="nx-fallback">
          {d.cta.seeSchedule}
        </Link>
      </noscript>
    </div>
  );
}
