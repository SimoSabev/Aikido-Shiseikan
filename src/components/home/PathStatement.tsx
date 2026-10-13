import { Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";

/** The dojo's own "no competition, harmony" text as one large statement. */
export function PathStatement({ locale }: { locale: Locale }) {
  const c = homeContent[locale].path;

  return (
    <section className="py-[calc(var(--section)*1.15)]" aria-labelledby="path">
      <div className="container-x">
        <Reveal>
          <h2 id="path" className="text-h3 text-ai">
            {c.title}
          </h2>
          <p className="mt-6 max-w-[38ch] font-display text-[clamp(1.5rem,0.9rem+2vw,2.5rem)] font-medium leading-[1.2] tracking-[-0.03em] text-sumi">
            {c.statement}
          </p>
          <p className="mt-8 max-w-[52ch] text-lead text-ink-soft">{c.intro}</p>
        </Reveal>
      </div>
    </section>
  );
}
