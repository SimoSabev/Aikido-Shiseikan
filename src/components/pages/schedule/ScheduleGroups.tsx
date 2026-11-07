import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { landingCopy } from "@/content/landing";
import { schedulePageCopy } from "@/content/schedule-page";
import type { ScheduleGroup } from "@/content/schedule-page";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { timeLines } from "@/lib/schedule-text";
import { Go } from "@/components/v25/Go";
import { Icon } from "@/components/v25/Icon";

/** Five shared rows (photo, title, text, times, link) so every line of the three cards sits level. */
const ROWS = { "--rows": 5 } as CSSProperties;
const SIZES = "(max-width: 760px) 100vw, (max-width: 1000px) 50vw, 400px";

/** The times of a group, from the timetable data; the adults card adds the morning class after its evenings. */
function Times({ locale, kind }: { locale: Locale; kind: ScheduleGroup["kind"] }) {
  const lines = timeLines(kind, locale);
  const morning = kind === "adults" ? timeLines("morning", locale) : [];
  const [first, ...rest] = lines;
  return (
    <ul className="times">
      {first && <li>{`${first.days}, ${first.time}`}</li>}
      {morning.map((m) => (
        <li key={m.time}>
          <span className="chip morning">{schedulePageCopy[locale].morning}</span>
          {`${locale === "bg" ? m.days.toLowerCase() : m.days}, ${m.time}`}
        </li>
      ))}
      {rest.map((l) => (
        <li key={l.time}>{`${l.days}, ${l.time}`}</li>
      ))}
    </ul>
  );
}

/** Who trains and when: the three groups with a real photograph, their times, and a link that picks the group in the form. */
export function ScheduleGroups({ locale }: { locale: Locale }) {
  const c = schedulePageCopy[locale];
  const text = landingCopy[locale].groups;
  return (
    <section className="sec bl paper" id="grupi" aria-labelledby="h-grupi">
      <div className="sh">
        <h2 id="h-grupi">{landingCopy[locale].groupsTitle}</h2>
      </div>
      <ul className="groups rvl" style={ROWS}>
        {c.groups.map((group) => {
          const g = text.find((x) => x.kind === group.kind);
          return (
            <li key={group.kind}>
              <div className="g-ph">
                <Image
                  src={group.photo.src}
                  width={group.photo.width}
                  height={group.photo.height}
                  alt={group.photo.alt}
                  sizes={SIZES}
                  style={{ objectPosition: group.photo.position }}
                />
              </div>
              <h3>
                <i className={group.kind === "adults" ? "mk" : `mk ${group.kind}`} aria-hidden="true" />
                {g?.title}
              </h3>
              <p>{g?.text}</p>
              <Times locale={locale} kind={group.kind} />
              <Link className="ln" href={`${localePath(locale, "/free-training")}?group=${group.kind}`}>
                {group.link}
                <Icon name="arrow" />
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="end rv">
        <Go locale={locale} />
      </div>
    </section>
  );
}
