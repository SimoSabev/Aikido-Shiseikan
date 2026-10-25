import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";

/**
 * What happens after sending the form, as four numbered lines. Shown beside every booking form so
 * a nervous parent or adult knows what comes next. Only confirmed or OWNER-CONFIRM-marked copy.
 * `onBand` sets it in white for the solid blue sign-up band.
 */
export function FirstSteps({ locale, className = "", onBand = false }: { locale: Locale; className?: string; onBand?: boolean }) {
  const c = homeContent[locale];
  const soft = onBand ? "text-on-band-soft" : "text-ink-soft";

  return (
    <div className={className}>
      <h3 className={`text-[1.0625rem] font-semibold ${soft}`}>{c.firstTitle}</h3>
      <ol className={`mt-3 border-t ${onBand ? "border-on-band/50" : "border-sumi"}`}>
        {c.steps.map((step, i) => (
          <li key={step.title} className={`grid grid-cols-[2.25rem_1fr] gap-x-3 border-b py-4 ${onBand ? "border-on-band/20" : "border-rule"}`}>
            <span aria-hidden className={`time-figure text-[1.375rem] leading-[1.35] ${onBand ? "text-on-band" : "text-ai"}`}>
              {i + 1}
            </span>
            <div>
              <p className="font-semibold">{step.title}</p>
              <p className={`mt-0.5 ${soft}`}>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
