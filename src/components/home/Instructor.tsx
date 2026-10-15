import { Photo } from "@/components/Media";
import { Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";

/**
 * The teacher: the name large, the imprint as a definition list of sourced lines only (no years of
 * experience, Q44), and the group photograph beside it with a factual caption.
 */
export function Instructor({ locale }: { locale: Locale }) {
  const c = homeContent[locale].instructor;

  return (
    <section className="pb-[var(--section)]" aria-labelledby="sensei">
      <div className="container-x grid items-start gap-x-16 gap-y-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <div aria-hidden className="chapter-rule" />
          <h2 id="sensei" className="mt-5 text-h2">
            {c.name}
          </h2>
          <dl className="mt-8 border-t border-rule">
            {c.imprint.map((line) => (
              <div key={line.label} className="grid gap-x-6 border-b border-rule py-3.5 sm:grid-cols-[11rem_1fr]">
                <dt className="text-ink-soft">{line.label}</dt>
                <dd className="font-medium">{line.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal as="div" className="lg:col-span-6" delay={0.08}>
          <figure>
            <Photo name="kids-group-sensei" alt={c.photoAlt} sizes="(min-width: 1240px) 580px, (min-width: 1024px) 48vw, 100vw" className="aspect-[4/3]" imgClassName="object-[45%_55%]" />
            <figcaption className="plate-caption">{c.photoAlt}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
