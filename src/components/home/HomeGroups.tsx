import Link from "next/link";
import type { CSSProperties } from "react";
import { landingCopy } from "@/content/landing";
import { timeLines } from "@/lib/schedule-text";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { GroupsSection } from "../v25/Groups";
import { Icon } from "../v25/Icon";

/** The link keeps the cards' last row even where a card has no times line, so the links sit level. */
const LAST_ROW = { gridRow: "-2 / -1" } as CSSProperties;

/**
 * The groups on the landing: each card links to the groups on the schedule page. The kids card
 * adds its days and hours ("Вторник и четвъртък, 19:00 до 20:00"), read from the timetable data
 * like the groups on /програма; the adults and mixed cards already say when in their text.
 */
export function HomeGroups({ locale }: { locale: Locale }) {
  const c = landingCopy[locale];
  const kidsTimes = timeLines("kids", locale);
  return (
    <GroupsSection
      locale={locale}
      extraRows={2}
      cardEnd={(group) => (
        <>
          {group.kind === "kids" && kidsTimes.length > 0 && (
            <ul className="times">
              {kidsTimes.map((l) => (
                <li key={l.time}>{`${l.days}, ${l.time}`}</li>
              ))}
            </ul>
          )}
          <Link className="ln" href={`${localePath(locale, "/програма")}#grupi`} style={LAST_ROW}>
            {c.groupsLink}
            <span className="sr">{group.linkSr}</span>
            <Icon name="arrow" />
          </Link>
        </>
      )}
    />
  );
}
