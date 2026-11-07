import type { ClassKind } from "@/content/schedule";
import { pageHeads } from "@/content/heads";
import { schedulePageCopy } from "@/content/schedule-page";
import { weekCopy } from "@/content/week";
import type { Locale } from "@/lib/site";
import { Mark } from "@/components/v25/Mark";
import { PageHead } from "@/components/v25/PageHead";
import { FilteredWeek } from "./schedule/FilteredWeek";
import { ScheduleGroups } from "./schedule/ScheduleGroups";

/** The legend in the head: kids, adults, adults morning, mixed. */
const LEGEND: readonly ClassKind[] = ["kids", "adults", "morning", "mixed"];

/**
 * Програма: the head with the four class colours, the full week with the audience filter, every
 * class one tap from the form with it chosen, then the groups. The week's h2 is for screen
 * readers only, so the day names (h3) sit under it.
 */
export function SchedulePage({ locale }: { locale: Locale }) {
  const c = schedulePageCopy[locale];
  const kinds = weekCopy[locale].kinds;

  return (
    <>
      <PageHead
        locale={locale}
        title={c.title}
        image={pageHeads.programa}
        crumbs={[{ label: c.crumb }]}
        lead={c.lead}
        facts={LEGEND.map((kind) => (
          <li key={kind}>
            <Mark kind={kind} />
            <span>{kinds[kind]}</span>
          </li>
        ))}
      />

      <section className="sec bl" aria-labelledby="h-week">
        <h2 className="sr" id="h-week">
          {c.weekTitle}
        </h2>
        <FilteredWeek locale={locale} />
        <p className="wnote">{c.note}</p>
      </section>

      <ScheduleGroups locale={locale} />
    </>
  );
}
