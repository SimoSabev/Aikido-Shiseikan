import type { ClassKind, UpcomingClass } from "@/content/schedule";
import { kindOf, upcomingClasses } from "@/content/schedule";

/** One entry per audience (kids, adults, family), in the order of the schedule tabs. */
const audienceKinds: readonly (readonly ClassKind[])[] = [["kids"], ["morning", "adults"], ["family"]];

/** More than a week of classes, so every audience finds its next one, also on Sunday night. */
const LOOKAHEAD = 16;

/** The next class a visitor can still join for each audience: kids, adults (morning or evening), family. */
export function nextPerAudience(now: Date): UpcomingClass[] {
  const upcoming = upcomingClasses(now, LOOKAHEAD);
  return audienceKinds.flatMap((kinds) => {
    const hit = upcoming.find((u) => kinds.includes(kindOf(u.slot)));
    return hit ? [hit] : [];
  });
}
