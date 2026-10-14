import Image from "next/image";
import Link from "next/link";
import type { ClassSlot, Weekday } from "@/content/schedule";
import { schedule, slotId, weekdays } from "@/content/schedule";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import mark from "../../../public/media/brand/mark.png";
import wordmark from "../../../public/media/brand/wordmark.png";

/**
 * Lab-only shared content and small pieces for the three v3 directions (BG). Every line is a
 * confirmed fact (dojo/facts.md, dojo/people.md) or already shipped copy; OWNER-CONFIRM notes mark
 * the rest. Nothing here is imported by production pages.
 */
export const d = t("bg");

export const nav = [
  { href: "/програма", label: "Програма" },
  { href: "/курс", label: "Курс за начинаещи" },
  { href: "/новини", label: "Новини" },
  { href: "#contact", label: "Контакти" },
] as const;

export const facts = {
  dojo: dojo.name,
  sensei: "Сенсей Тодор Гетов",
  rank: "VI дан Айкикай",
  since: "Практикува айкидо от 1990 г.",
  awa: "Aikido World Alliance",
  sato: "Шихан Андрю Сато, VII дан Айкикай",
  address: "ул. „Петко Стайнов“ 3, ССБ „Успех“, ет. 4",
  city: "Варна",
  // OWNER-CONFIRM (Q7): "удобни дрехи, кимоно не е нужно" is shipped migration copy, not from Wix.
  terms: "Без опит. В удобни спортни дрехи, кимоно не е нужно.",
  free: "Първата тренировка е безплатна.",
  // The dojo's own words on Wix (docs/wix-audit/content/home.md).
  noCompetition: "Обучението не акцентува към боя и състезателния принцип.",
} as const;

export const bookHref = (slot: ClassSlot) => `${localePath("bg", "/free-training")}?slot=${encodeURIComponent(slotId(slot))}`;

/** Class days with their start times, straight from the timetable: "Вт 07:00, 19:00, 20:00". */
export function hoursByDay(): { day: Weekday; label: string; times: string }[] {
  return weekdays.flatMap((day) => {
    const starts = schedule.filter((s) => s.day === day).map((s) => s.start).toSorted();
    return starts.length ? [{ day, label: d.daysShort[day], times: starts.join(", ") }] : [];
  });
}

/** The original lockup: wave mark and the Wix wordmark image, never re-typeset. */
export function Lockup({ height = 40 }: { height?: number }) {
  return (
    <Link href="/" className="lab-lockup" aria-label="Шисейкан Айкидо Доджо, начало">
      <Image src={mark} alt="" style={{ height, width: "auto" }} priority />
      <Image src={wordmark} alt="" style={{ height: height * 0.82, width: "auto" }} priority />
    </Link>
  );
}

export function PhoneLink({ className = "" }: { className?: string }) {
  return (
    <a href={dojo.phoneHref} className={`whitespace-nowrap ${className}`}>
      {dojo.phone}
    </a>
  );
}
