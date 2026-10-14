"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useSyncExternalStore } from "react";
import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import { kindStyle } from "@/components/WeekSchedule";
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
 * One row tall enough for a thumb; the placeholder uses the same height so nothing jumps.
 * The placeholder and the real rows share keys (the index) and classes, so React keeps the
 * same <li> nodes at hydration and the hero entrance never replays.
 */
const rowBox = "hero-cell min-h-[3.75rem] border-t border-ink/15 last:border-b";

/** Stagger index for the hero entrance (.hero-cell in motion.css). */
const cellDelay = (i: number) => ({ "--i": i }) as CSSProperties;

/** "Днес · сряда", "Утре · сряда", or the weekday: the day is never lost behind a relative word. */
function whenLabel(locale: Locale, { slot, daysAhead }: UpcomingClass): string {
  const d = t(locale);
  const day = locale === "bg" ? d.days[slot.day].toLowerCase() : d.days[slot.day];
  if (daysAhead === 0) return `${d.next.today} · ${day}`;
  if (daysAhead === 1) return `${d.next.tomorrow} · ${day}`;
  return d.days[slot.day];
}

/**
 * The next class for each audience as a plain ruled list of one-tap rows. Every
 * row opens the sign-up form with that class chosen (?slot=). Colour square plus
 * the kind's name: colour is never the only cue.
 */
export function NextClassRows({ locale }: { locale: Locale }) {
  const d = t(locale);
  const minuteStamp = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (minuteStamp === 0) {
    return (
      <>
        <ul aria-hidden className="rows-placeholder">
          {[0, 1, 2].map((i) => (
            <li key={i} className={rowBox} style={cellDelay(i)} />
          ))}
        </ul>
        <noscript>
          <Link href={localePath(locale, "/програма")} className="inline-flex min-h-11 items-center font-semibold text-ai underline underline-offset-4">
            {d.cta.seeSchedule}
          </Link>
        </noscript>
      </>
    );
  }

  const rows = nextPerAudience(new Date(minuteStamp * MINUTE));

  return (
    <ul>
      {rows.map((u, i) => {
        const kind = kindOf(u.slot);
        const href = `${localePath(locale, "/free-training")}?slot=${encodeURIComponent(slotId(u.slot))}`;
        return (
          <li key={i} className={rowBox} style={cellDelay(i)}>
            <Link
              href={href}
              className="group flex min-h-[3.75rem] items-center gap-3.5 py-2 pr-1 transition-[background-color,scale] duration-150 ease-[var(--ease-out)] hover:bg-white active:scale-[0.98]"
            >
              <span aria-hidden className={`h-3 w-3 flex-none rounded-[2px] ${kindStyle[kind].dot}`} />
              <span className="min-w-[4.6rem] flex-none whitespace-nowrap font-display text-[1.3rem] font-semibold leading-none tracking-[-0.02em] tabular-nums">{u.slot.start}</span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block font-semibold">{d.kinds[kind].label}</span>
                <span className="block text-[0.9rem] text-ink-soft first-letter:uppercase">{whenLabel(locale, u)}</span>
              </span>
              <CaretRight size={20} weight="bold" aria-hidden className="flex-none text-ink-faint transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
