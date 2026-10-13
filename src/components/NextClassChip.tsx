"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { nextClass } from "@/content/schedule";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

type Props = {
  locale: Locale;
  isInverted?: boolean;
};

const MINUTE = 60_000;

function subscribe(onChange: () => void): () => void {
  const id = window.setInterval(onChange, MINUTE);
  return () => window.clearInterval(id);
}

/** Minute-resolution clock so the snapshot is stable between ticks. */
function getSnapshot(): number {
  return Math.floor(Date.now() / MINUTE);
}

function getServerSnapshot(): number {
  return 0;
}

export function NextClassChip({ locale, isInverted = false }: Props) {
  const d = t(locale);
  const minuteStamp = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (minuteStamp === 0) {
    // Server / pre-hydration: render a stable placeholder of identical size.
    return <span aria-hidden className="inline-block h-11 w-56 max-w-full rounded-[var(--radius-m)]" />;
  }

  const { slot, daysAhead, inProgress } = nextClass(new Date(minuteStamp * MINUTE));
  const when = inProgress
    ? d.next.now
    : daysAhead === 0
      ? d.next.today
      : daysAhead === 1
        ? d.next.tomorrow
        : (locale === "bg" ? d.days[slot.day].toLowerCase() : d.days[slot.day]);

  const tone = isInverted ? "bg-white/8 text-white ring-white/15 hover:ring-white/40" : "bg-white text-ink ring-ink/10 hover:ring-ink/30";

  return (
    <Link
      href={localePath(locale, "/програма")}
      className={`inline-flex min-h-11 max-w-full flex-wrap items-center gap-x-2.5 gap-y-0.5 py-1 rounded-[var(--radius-m)] pl-3 pr-5 text-[0.8rem] ring-1 shadow-sm transition sm:gap-3 sm:text-sm ${tone}`}
    >
      <span className="live-dot h-2.5 w-2.5 rounded-full bg-tide" aria-hidden />
      <span className={isInverted ? "text-tide-light" : "text-ink-soft"}>{inProgress ? when : d.next.label}</span>
      <span className="font-semibold tabular-nums">
        {inProgress ? "" : `${when}, `}
        {slot.start}
      </span>
      <span className={`max-[400px]:hidden ${isInverted ? "text-white/70" : "text-ink-soft"}`}>{d.groups[slot.group]}</span>
    </Link>
  );
}

/** The same fact as plain footer text: "Следваща тренировка: днес, 20:00, Възрастни". */
export function NextClassLine({ locale }: { locale: Locale }) {
  const d = t(locale);
  const minuteStamp = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (minuteStamp === 0) return <span aria-hidden className="inline-block h-11 w-64 max-w-full" />;

  const { slot, daysAhead, inProgress } = nextClass(new Date(minuteStamp * MINUTE));
  const when = inProgress ? d.next.now : daysAhead === 0 ? d.next.today : daysAhead === 1 ? d.next.tomorrow : (locale === "bg" ? d.days[slot.day].toLowerCase() : d.days[slot.day]);

  return (
    <Link href={localePath(locale, "/програма")} className="inline-flex min-h-11 items-center text-ink-soft underline-offset-4 hover:text-ink hover:underline">
      <span>
        {d.next.label}: {when}
        {inProgress ? "" : `, ${slot.start}`}, {d.groups[slot.group]}
      </span>
    </Link>
  );
}
