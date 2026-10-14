import { Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";

/**
 * The emptiest section of the page: one centred column, the dojo's own "no competition, harmony"
 * wording in italic, then the plain definition line. No band, no heading column, no rule.
 */
export function PathStatement({ locale }: { locale: Locale }) {
  const c = homeContent[locale].path;

  return (
    <section className="py-[var(--pause)]" aria-labelledby="path">
      <Reveal className="container-x">
        <div className="mx-auto max-w-[38rem] text-center">
          <h2 id="path" className="text-h3 font-normal text-ink-soft">
            {c.title}
          </h2>
          <p className="mt-6 text-[clamp(1.5rem,1.2rem+1.2vw,2rem)] italic leading-[1.4]">{c.statement}</p>
          <p className="mt-10 text-ink-soft">{c.intro}</p>
        </div>
      </Reveal>
    </section>
  );
}
