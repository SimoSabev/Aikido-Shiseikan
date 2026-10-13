import Link from "next/link";
import { Photo } from "@/components/Media";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { buttonClass } from "@/components/ui";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";
import { t } from "@/lib/i18n";

/**
 * Four steps in one row: a big display numeral, one calm real photograph and a
 * short confirmed line each. The one button follows, once.
 */
export function FirstClassSteps({ locale }: { locale: Locale }) {
  const c = homeContent[locale];
  const d = t(locale);

  return (
    <section className="bg-white py-[var(--section)]" aria-labelledby="first">
      <div className="container-x">
        <h2 id="first" className="text-h2">
          {c.firstTitle}
        </h2>
        <p className="mt-5 max-w-[52ch] text-lead text-ink-soft">{c.firstLead}</p>

        <RevealGroup as="ol" className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {c.steps.map((step, i) => (
            <RevealItem key={step.title}>
              <span className="block font-display text-[clamp(3rem,2.2rem+3vw,4.5rem)] font-semibold leading-none tracking-[-0.04em] text-ai tabular-nums">
                {i + 1}
              </span>
              <Photo
                name={step.photo}
                alt={step.alt}
                sizes="(min-width: 1320px) 300px, (min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw"
                className="mt-5 aspect-[16/9] sm:aspect-[4/3] rounded-[var(--radius-s)]"
                imgClassName={step.focus}
              />
              <h3 className="mt-5 text-h3">{step.title}</h3>
              <p className="mt-2 text-ink-soft">{step.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Link href="#zapishi-se" className={buttonClass("primary", "mt-14", "lg")}>
          {d.cta.freeClass}
        </Link>
      </div>
    </section>
  );
}
