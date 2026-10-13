import Link from "next/link";
import { kindStyle } from "@/components/WeekSchedule";
import type { ClassKind, ClassSlot } from "@/content/schedule";
import { kindOf, schedule, slotId } from "@/content/schedule";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

const d = t("bg");

/** The free-class page with this class preselected (?slot= is read by LeadForm). */
export const bookHref = (slot: ClassSlot) => `${localePath("bg", "/free-training")}?slot=${encodeURIComponent(slotId(slot))}`;

/** Where every concept's one button leads: the sign-up form on the same page. */
export const FORM_ANCHOR = "#zapishi-se";

/** Small coloured square plus the class kind's name: colour is never the only cue. */
export function KindKey({ kind, className = "" }: { kind: ClassKind; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className={`h-3 w-3 flex-none rounded-[2px] ${kindStyle[kind].dot}`} aria-hidden />
      <span>{d.kinds[kind].label}</span>
    </span>
  );
}

/** The keys of several kinds side by side. */
export function KindKeys({ kinds, className = "" }: { kinds: readonly ClassKind[]; className?: string }) {
  return (
    <span className={`flex flex-wrap gap-x-5 gap-y-1 ${className}`}>
      {kinds.map((k) => (
        <KindKey key={k} kind={k} />
      ))}
    </span>
  );
}

/** Every slot of the given kinds in weekday order, each a link that books that class. */
export function ClassTimes({ kinds, className = "" }: { kinds: readonly ClassKind[]; className?: string }) {
  const slots = schedule
    .filter((s) => kinds.includes(kindOf(s)))
    .toSorted((a, b) => a.day - b.day || a.start.localeCompare(b.start));
  return (
    <ul className={className}>
      {slots.map((slot) => (
        <li key={slotId(slot)}>
          <Link
            href={bookHref(slot)}
            className="inline-flex min-h-11 items-center gap-3 tabular-nums transition-colors duration-150 hover:text-ai"
          >
            <span className={`h-3 w-3 flex-none rounded-[2px] ${kindStyle[kindOf(slot)].dot}`} aria-hidden />
            <span className="font-semibold">{d.days[slot.day]}</span>
            <span>
              {slot.start} до {slot.end}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Address and phone, as plain text lines (the sign-up section of every concept). */
export function ContactLines({ className = "" }: { className?: string }) {
  const a = dojo.address.bg;
  return (
    <div className={className}>
      <p>
        {a.city}, {a.street}
      </p>
      <p className="mt-1">
        или се обадете на{" "}
        <a href={dojo.phoneHref} className="inline-block whitespace-nowrap py-2 font-semibold underline underline-offset-4">
          {dojo.phone}
        </a>
      </p>
    </div>
  );
}

/** The phone line under the hero button: one quiet link, 44px tall. */
export function PhoneLink({ className = "" }: { className?: string }) {
  return (
    <span className={`text-ink-soft ${className}`}>
      или се обадете на{" "}
      <a href={dojo.phoneHref} className="inline-block whitespace-nowrap py-3 font-semibold text-ai underline-offset-4 hover:underline">
        {dojo.phone}
      </a>
    </span>
  );
}
