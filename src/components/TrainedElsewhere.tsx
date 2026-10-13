import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";

const copy = {
  bg: { lead: "Тренирали сте другаде?", call: "Обадете ни се" },
  en: { lead: "Trained somewhere else?", call: "Give us a call" },
} as const;

/**
 * A one-line welcome for people who already train. It promises nothing about
 * grades or joining mid-course.
 * OWNER-CONFIRM (Q49): how the dojo receives students from other dojos.
 */
export function TrainedElsewhere({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <p className="text-lead">
      <span className="font-semibold">{c.lead}</span>{" "}
      <a href={dojo.phoneHref} className="inline-block py-2 font-semibold text-ai underline underline-offset-4">
        {c.call}, {dojo.phone}
      </a>
    </p>
  );
}
