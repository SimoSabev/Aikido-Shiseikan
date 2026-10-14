import { Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";

/**
 * What aikido is, then the dojo's own "no competition, harmony" wording as one
 * calm statement. Same two-column rhythm as the FAQ and the other text sections:
 * a quiet display size and a readable measure, not a shout.
 */
export function PathStatement({ locale }: { locale: Locale }) {
  const c = homeContent[locale].path;

  return (
    <section className="py-[var(--section)]" aria-labelledby="path">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <h2 id="path" className="text-h2 lg:col-span-4">
          {c.title}
        </h2>
        <Reveal className="lg:col-span-8">
          <p className="max-w-[56ch] text-lead text-ink-soft">{c.intro}</p>
          <p className="mt-8 max-w-[46ch] border-t border-ink/25 pt-8 font-display text-[clamp(1.2rem,1rem+0.8vw,1.55rem)] font-normal leading-[1.5] tracking-[-0.005em] text-sumi">
            {c.statement}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
