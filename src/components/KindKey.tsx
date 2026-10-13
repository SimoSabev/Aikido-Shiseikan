import { kindStyle } from "@/components/WeekSchedule";
import type { ClassKind } from "@/content/schedule";
import type { Locale } from "@/lib/site";
import { t } from "@/lib/i18n";

/** Small coloured square plus the class kind's name: colour is never the only cue. */
export function KindKey({ kind, locale }: { kind: ClassKind; locale: Locale }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className={`h-3 w-3 flex-none rounded-[2px] ${kindStyle[kind].dot}`} aria-hidden />
      <span>{t(locale).kinds[kind].label}</span>
    </span>
  );
}
