"use client";

import Link from "next/link";
import type { UpcomingClass } from "@/content/schedule";
import { kindOf, nextClass } from "@/content/schedule";
import { landingCopy } from "@/content/landing";
import { weekCopy } from "@/content/week";
import type { Locale } from "@/lib/site";
import { slotHref, whenLabel } from "@/lib/schedule-text";
import { useNowMinute } from "@/lib/use-now-minute";
import { Icon } from "./Icon";

/** "днес, 10:00, Смесена (деца и възрастни)": here, and only here, the mixed class says who it is for. */
function heroWhen(locale: Locale, next: UpcomingClass): string {
  const label = whenLabel(locale, next);
  if (kindOf(next.slot) !== "mixed") return label;
  return label.slice(0, -weekCopy[locale].kinds.mixed.length) + landingCopy[locale].hero.nextMixed;
}

/**
 * The hero's first fact: the next class in Europe/Sofia, one tap from the form with it chosen.
 * Computed in the browser only; without JavaScript the row stays hidden (the week below has every class).
 */
export function NextClassFact({ locale }: { locale: Locale }) {
  const now = useNowMinute();
  const next = now ? nextClass(now) : undefined;
  if (!next) return null;

  const c = landingCopy[locale].hero;
  return (
    <li>
      <Icon name="clock" />
      <span>
        {`${c.nextLabel} `}
        <b>{heroWhen(locale, next)}</b>{" "}
        <Link href={slotHref(locale, next.slot)}>{c.nextPick}</Link>
      </span>
    </li>
  );
}
