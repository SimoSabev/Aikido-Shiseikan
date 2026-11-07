"use client";

import Link from "next/link";
import type { UpcomingClass } from "@/content/schedule";
import { kindOf, nextClass } from "@/content/schedule";
import { landingCopy } from "@/content/landing";
import type { Locale } from "@/lib/site";
import { slotHref, whenLabel } from "@/lib/schedule-text";
import { useNowMinute } from "@/lib/use-now-minute";
import { Icon } from "./Icon";

/** "днес, 10:00, Смесена (деца и възрастни)": here, and only here, the mixed class says who it is for. */
function heroWhen(locale: Locale, next: UpcomingClass): string {
  return whenLabel(locale, next, kindOf(next.slot) === "mixed" ? landingCopy[locale].hero.nextMixed : undefined);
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
  const when = heroWhen(locale, next);
  return (
    <li>
      <Icon name="clock" />
      <span>
        {`${c.nextLabel} `}
        <b>{when}</b>{" "}
        <Link href={slotHref(locale, next.slot)}>
          {c.nextPick}
          {/* out of context the link still names the class it picks */}
          <span className="sr">{`: ${when}`}</span>
        </Link>
      </span>
    </li>
  );
}
