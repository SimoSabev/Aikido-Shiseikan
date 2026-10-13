import Link from "next/link";
import { Photo } from "@/components/Media";
import { Reveal } from "@/components/motion/Reveal";
import { buttonClass } from "@/components/ui";
import { t } from "@/lib/i18n";
import { firstClassSteps } from "./copy";
import { FORM_ANCHOR } from "./parts";

const d = t("bg");

/**
 * The storyline: one row per step. On desktop the left cell is CSS
 * `position: sticky` inside its own row, so the step number, title and the one
 * button stay with the reader while that step's photo and text scroll past,
 * then the next row's cell takes over. No scroll listener. On phones the left
 * cell is a simple label above the step (the global action bar carries the button).
 */
export function FirstClassStory() {
  return (
    <ol className="container-x">
      {firstClassSteps.map((step, i) => (
        <li key={step.title} className="grid gap-6 border-t border-ink/15 py-10 lg:grid-cols-12 lg:gap-12 lg:py-0">
          <div className="lg:col-span-4 lg:py-20">
            <div className="flex items-baseline gap-4 lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:block">
              <span className="font-display text-[clamp(2.4rem,1.6rem+3.4vw,6.4rem)] font-semibold leading-none text-ai tabular-nums">{i + 1}</span>
              <h3 className="font-display text-h3 lg:mt-5 lg:max-w-[14ch] lg:text-[clamp(1.3rem,1rem+0.9vw,1.9rem)]">{step.title}</h3>
              <Link href={FORM_ANCHOR} className={`${buttonClass("primary")} mt-9 max-lg:hidden`}>
                {d.cta.freeClass}
              </Link>
            </div>
          </div>
          <Reveal className="lg:col-span-7 lg:col-start-6 lg:py-20">
            <Photo
              name={step.photo}
              alt={step.alt}
              sizes="(min-width: 1320px) 700px, (min-width: 1024px) 55vw, 100vw"
              className="aspect-[3/2] w-full rounded-[var(--radius-m)]"
              imgClassName={step.focus}
            />
            <div className="mt-6 max-w-[56ch] space-y-3 text-lead text-ink-soft">
              {step.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
