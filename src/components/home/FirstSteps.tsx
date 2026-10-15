import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";

/**
 * What happens after sending the form, as four numbered lines. Shown beside every booking form so
 * a nervous parent or adult knows what comes next. Only confirmed or OWNER-CONFIRM-marked copy.
 */
export function FirstSteps({ locale, className = "" }: { locale: Locale; className?: string }) {
  const c = homeContent[locale];

  return (
    <div className={className}>
      <h3 className="text-[1.0625rem] font-semibold text-ink-soft">{c.firstTitle}</h3>
      <ol className="mt-3 border-t border-sumi">
        {c.steps.map((step, i) => (
          <li key={step.title} className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-b border-rule py-4">
            <span aria-hidden className="time-figure text-[1.375rem] leading-[1.35] text-ai">
              {i + 1}
            </span>
            <div>
              <p className="font-semibold">{step.title}</p>
              <p className="mt-0.5 text-ink-soft">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
