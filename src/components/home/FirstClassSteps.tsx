import { ChapterHead } from "@/components/ChapterHead";
import { Plate } from "@/components/Media";
import { Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";

/**
 * The first class on a paper-deep band: one wide plate of the empty hall, then the four steps as a
 * numbered ruled list (title left, line right). No per-step photographs, no second button: the
 * sign-up follows a few screens down. Where the page already sits on a deep band (isOnPaper) it
 * takes the paper ground instead.
 */
export function FirstClassSteps({ locale, isOnPaper = false }: { locale: Locale; isOnPaper?: boolean }) {
  const c = homeContent[locale];

  return (
    <section className={`${isOnPaper ? "" : "bg-washi-2"} py-[var(--major)]`} aria-labelledby="first">
      <div className="container-x">
        <ChapterHead id="first" title={c.firstTitle} lead={c.firstLead} />

        <Reveal>
          <Plate
            name="dojo-hall-warm-2"
            alt={c.firstPhotoAlt}
            caption={c.firstPhotoAlt}
            sizes="(min-width: 1200px) 1116px, 100vw"
            figureClassName="mt-[var(--s-7)]"
            className="aspect-[2.2/1]"
            imgClassName="object-[50%_80%]"
          />
        </Reveal>

        <ol className="mt-[var(--s-7)] border-t border-sumi">
          {c.steps.map((step, i) => (
            <li key={step.title} className="grid gap-x-8 gap-y-2 border-b border-rule py-6 lg:grid-cols-12">
              <div className="flex items-baseline gap-5 lg:col-span-5">
                <span aria-hidden className="time-figure w-8 flex-none font-serif text-[2rem] leading-none">
                  {i + 1}
                </span>
                <h3 className="min-w-0 text-h3">{step.title}</h3>
              </div>
              <p className="max-w-[52ch] pl-[3.25rem] text-ink-soft lg:col-span-7 lg:pl-0">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
