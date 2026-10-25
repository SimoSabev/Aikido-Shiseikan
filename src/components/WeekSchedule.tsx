"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useState, useSyncExternalStore } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { ClassKind, ClassSlot, Weekday } from "@/content/schedule";
import { kindOf, slotId, slotsForDay, sofiaWeekday, weekdays } from "@/content/schedule";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

/** What a visitor filters by: the audience, not the colour. Adults include the morning class. */
type Filter = "all" | "kids" | "adults" | "mixed";
const FILTERS: readonly Filter[] = ["all", "kids", "adults", "mixed"];
const inFilter = (kind: ClassKind, filter: Filter) => filter === "all" || kind === filter || (filter === "adults" && kind === "morning");

const copy = {
  bg: { all: "Всички", kids: "Деца", adults: "Възрастни", mixed: "Смесена", today: "Днес", none: "Няма тренировка", book: "Запази" },
  en: { all: "All", kids: "Children", adults: "Adults", mixed: "Mixed", today: "Today", none: "No class", book: "Book" },
} as const;

/** Today in Varna, read only after hydration (0 on the server), refreshed every minute. */
const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
};
const getToday = () => sofiaWeekday();
const getServerToday = () => 0;

const bookHref = (locale: Locale, slot: ClassSlot) => `${localePath(locale, "/free-training")}?slot=${encodeURIComponent(slotId(slot))}`;

function ClassCard({ slot, locale }: { slot: ClassSlot; locale: Locale }) {
  const d = t(locale);
  const kind = kindOf(slot);
  const note = d.kinds[kind].note;
  return (
    <Link href={bookHref(locale, slot)} data-kind={kind} className="wk-card group">
      <span className="wk-time">
        <time>{slot.start}</time>
        <span className="wk-end">
          {locale === "bg" ? "до" : "to"} {slot.end}
        </span>
      </span>
      <span className="wk-kind">{d.kinds[kind].label}</span>
      {note && <span className="wk-note">{note}</span>}
      <span className="wk-book">
        {copy[locale].book}
        <ArrowRight size={18} weight="bold" aria-hidden className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

/**
 * The week, built to be understood at a glance. A row of audience buttons narrows it to one group;
 * desktop shows seven day columns of colour cards (the time large, the group named, one tap books it),
 * phones show one row per class with the rest days last. Today is marked. Without JS every class shows.
 */
export function WeekSchedule({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const d = t(locale);
  const [filter, setFilter] = useState<Filter>("all");
  const today = useSyncExternalStore(subscribe, getToday, getServerToday) as Weekday | 0;
  // Desktop: rest days get a narrow column so the class columns have room.
  const columns = { "--wk-cols": weekdays.map((day) => (slotsForDay(day).length ? "minmax(0,1fr)" : "minmax(0,0.6fr)")).join(" ") } as CSSProperties;

  return (
    <div className="wk">
      <div role="group" aria-label={locale === "bg" ? "Покажи тренировките за" : "Show classes for"} className="wk-filters" data-print-hide="">
        {FILTERS.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} data-kind={f === "all" ? undefined : f} className="wk-filter">
            {f !== "all" && <span aria-hidden className="kind-square" />}
            {c[f]}
          </button>
        ))}
      </div>

      <ol className="timetable wk-grid" style={columns}>
        {weekdays.map((day) => {
          const all = slotsForDay(day);
          const slots = all.filter((s) => inFilter(kindOf(s), filter));
          const isToday = today === day;
          return (
            <li key={day} className="wk-day" data-today={isToday || undefined} data-rest={all.length === 0 || undefined}>
              <p className="wk-day-name">
                <span>{d.days[day]}</span>
                {isToday && <span className="wk-today">{c.today}</span>}
              </p>
              {all.length === 0 ? (
                <p className="wk-empty">{d.rest}</p>
              ) : slots.length === 0 ? (
                <p className="wk-empty">{c.none}</p>
              ) : (
                <ul className="wk-cards">
                  {slots.map((slot) => (
                    <li key={slot.start}>
                      <ClassCard slot={slot} locale={locale} />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>

    </div>
  );
}
