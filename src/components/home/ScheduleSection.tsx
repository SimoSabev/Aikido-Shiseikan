import Link from "next/link";
import { KindKey } from "@/components/KindKey";
import { WeekSchedule } from "@/components/WeekSchedule";
import { Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

/**
 * The one schedule section, right after the hero. The audience tabs are plain
 * anchors to the short "who trains" blocks under the week; the week is a day
 * list on phones and a compact grid from 768px. Every class books itself.
 */
export function ScheduleSection({ locale }: { locale: Locale }) {
  const c = homeContent[locale];
  const d = t(locale);

  return (
    <section id="programa" className="py-[var(--section)]" aria-labelledby="week">
      <div className="container-x">
        <h2 id="week" className="text-h2">
          {c.scheduleTitle}
        </h2>
        <p className="mt-5 max-w-[58ch] text-lead text-ink-soft">{c.scheduleLead}</p>

        <nav aria-label={c.whoLabel} className="mt-8 flex flex-wrap gap-x-8 border-b border-ink/15">
          {c.audiences.map((a) => (
            <a
              key={a.id}
              href={`#${a.id}`}
              className="-mb-px inline-flex min-h-12 items-center border-b-2 border-transparent text-[1.05rem] font-semibold transition-colors duration-150 hover:border-ink"
            >
              {a.title}
            </a>
          ))}
        </nav>

        <div className="mt-8">
          <WeekSchedule locale={locale} withLegend={false} />
        </div>

        <Reveal className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
          {c.audiences.map((a) => (
            <div key={a.id} id={a.id} className="scroll-mt-28 border-t border-ink/25 pt-5">
              <p className="flex flex-wrap gap-x-5 gap-y-1 text-[0.95rem] font-semibold text-ink-soft">
                {a.kinds.map((k) => (
                  <KindKey key={k} kind={k} locale={locale} />
                ))}
              </p>
              <h3 className="mt-3 text-h3">{a.title}</h3>
              <p className="mt-2 text-ink-soft">{a.sentence}</p>
            </div>
          ))}
        </Reveal>

        <Link
          href={localePath(locale, "/програма")}
          className="mt-8 inline-flex min-h-11 items-center font-semibold text-ai underline-offset-4 hover:underline"
        >
          {d.cta.seeSchedule}
        </Link>
      </div>
    </section>
  );
}
