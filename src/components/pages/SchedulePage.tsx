import type { ClassKind } from "@/content/schedule";
import { pageHeads } from "@/content/heads";
import { weekCopy } from "@/content/landing";
import { schedulePageCopy } from "@/content/schedule-page";
import type { Locale } from "@/lib/site";
import { PageHead } from "@/components/v25/PageHead";
import { FilteredWeek } from "./schedule/FilteredWeek";
import { ScheduleGroups } from "./schedule/ScheduleGroups";

/** The legend in the head follows the concept: kids, adults, adults morning, mixed. */
const LEGEND: readonly ClassKind[] = ["kids", "adults", "morning", "mixed"];

/**
 * Програма, design v25 (concept 25 programa): the head with the four class colours, the full week
 * with the audience filter, every class one tap from the form with it chosen, then the groups.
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
            <i className={kind === "adults" ? "mk" : `mk ${kind}`} aria-hidden="true" />
            <span>{kinds[kind]}</span>
          </li>
        ))}
      />

      <section className="sec bl" aria-label={c.weekLabel}>
        <FilteredWeek locale={locale} />
        <p className="wnote">{c.note}</p>
      </section>

      <ScheduleGroups locale={locale} />
    </>
  );
}
