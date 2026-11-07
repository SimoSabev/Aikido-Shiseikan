import Link from "next/link";
import type { LandingGroup } from "@/content/landing";
import { schedulePageCopy } from "@/content/schedule-page";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { timeLines } from "@/lib/schedule-text";
import { Go } from "@/components/v25/Go";
import { GroupsSection } from "@/components/v25/Groups";
import { Icon } from "@/components/v25/Icon";

/** The times of a group, from the timetable data; the adults card adds the morning class after its first evening line. */
function Times({ locale, kind }: { locale: Locale; kind: LandingGroup["kind"] }) {
  const [first, ...rest] = timeLines(kind, locale);
  const morning = kind === "adults" ? timeLines("morning", locale, { mid: true }) : [];
  return (
    <ul className="times">
      {first && <li>{`${first.days}, ${first.time}`}</li>}
      {morning.map((m) => (
        <li key={m.time}>
          <span className="chip morning">{schedulePageCopy[locale].morning}</span>
          {`${m.days}, ${m.time}`}
        </li>
      ))}
      {rest.map((l) => (
        <li key={l.time}>{`${l.days}, ${l.time}`}</li>
      ))}
    </ul>
  );
}

/** Who trains and when: the groups with their times, and a link that picks the group in the form. */
export function ScheduleGroups({ locale }: { locale: Locale }) {
  const links = schedulePageCopy[locale].groupLinks;
  return (
    <GroupsSection
      locale={locale}
      id="grupi"
      extraRows={2}
      cardEnd={(group) => (
        <>
          <Times locale={locale} kind={group.kind} />
          <Link className="ln" href={`${localePath(locale, "/free-training")}?group=${group.kind}`}>
            {links[group.kind]}
            <Icon name="arrow" />
          </Link>
        </>
      )}
      footer={
        <div className="end rv">
          <Go locale={locale} />
        </div>
      }
    />
  );
}
