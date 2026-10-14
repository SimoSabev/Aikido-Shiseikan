"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { upcomingClasses, slotId } from "@/content/schedule";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

const MINUTE = 60_000;

function subscribe(onChange: () => void): () => void {
  const id = window.setInterval(onChange, MINUTE);
  return () => window.clearInterval(id);
}
/** Minute-resolution clock so the snapshot is stable between ticks. */
const getSnapshot = () => Math.floor(Date.now() / MINUTE);
/** 0 on the server and during hydration: the clock is only read after mount. */
const getServerSnapshot = () => 0;

type Props = {
  locale: Locale;
  /** Extra classes on the wrapping <p> (the hero uses .hero-cell for its entrance). */
  className?: string;
};

/**
 * One plain line: "Следваща тренировка: днес, 20:00, Възрастни". It is a link that opens the
 * sign-up form with that class chosen (?slot=). The wrapper is the same element before and after
 * hydration, so an entrance animation on it never replays; the 3px seal mark is the only colour.
 */
export function NextClassLine({ locale, className = "" }: Props) {
  const d = t(locale);
  const minuteStamp = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const next = minuteStamp === 0 ? undefined : upcomingClasses(new Date(minuteStamp * MINUTE), 1)[0];

  const wrap = `flex min-h-11 items-center ${className}`;

  if (!next) {
    return (
      <p className={wrap}>
        <span aria-hidden className="next-placeholder h-5 w-[3px]" />
        <noscript>
          <Link href={localePath(locale, "/програма")} className="inline-flex min-h-11 items-center font-ui font-semibold text-ai underline underline-offset-4">
            {d.cta.seeSchedule}
          </Link>
        </noscript>
      </p>
    );
  }

  const { slot, daysAhead } = next;
  const when = daysAhead === 0 ? d.next.today : daysAhead === 1 ? d.next.tomorrow : locale === "bg" ? d.days[slot.day].toLowerCase() : d.days[slot.day];
  const href = `${localePath(locale, "/free-training")}?slot=${encodeURIComponent(slotId(slot))}`;

  return (
    <p className={wrap}>
      <Link href={href} className="group inline-flex min-h-11 items-center gap-3 font-ui text-[1.0625rem] text-ink">
        <span aria-hidden className="h-5 w-[3px] flex-none bg-hanko" />
        <span className="underline-offset-4 group-hover:underline">
          <span className="font-semibold text-hanko">{d.next.label}</span>: {when}, {slot.start}, {d.groups[slot.group]}
        </span>
      </Link>
    </p>
  );
}
