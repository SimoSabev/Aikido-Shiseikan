"use client";

import Link from "next/link";
import { kindOf, upcomingClasses } from "@/content/schedule";
import { landingCopy, weekCopy } from "@/content/landing";
import type { Locale } from "@/lib/site";
import { t } from "@/lib/i18n";
import { slotHref } from "@/lib/schedule-text";
import { useNowMinute } from "@/lib/use-sofia-minute";
import { Icon } from "./Icon";

/**
 * The hero's first fact: the next class in Europe/Sofia, one tap from the form with it chosen.
 * Computed in the browser only; without JavaScript the row stays hidden (the week below has every class).
 */
export function NextClassFact({ locale }: { locale: Locale }) {
  const now = useNowMinute();
  const next = now ? upcomingClasses(now, 1)[0] : undefined;
  if (!next) return null;

  const d = t(locale);
  const c = landingCopy[locale].hero;
  const { slot, daysAhead } = next;
  const dayName = locale === "bg" ? d.days[slot.day].toLowerCase() : d.days[slot.day];
  const when = daysAhead === 0 ? d.next.today : daysAhead === 1 ? d.next.tomorrow : dayName;

  return (
    <li>
      <Icon name="clock" />
      <span>
        {`${c.nextLabel} `}
        <b>{`${when}, ${slot.start}, ${weekCopy[locale].kinds[kindOf(slot)]}`}</b>{" "}
        <Link href={slotHref(locale, slot)}>{c.nextPick}</Link>
      </span>
    </li>
  );
}
