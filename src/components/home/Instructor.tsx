import { ChapterHead } from "@/components/ChapterHead";
import { Plate } from "@/components/Media";
import { Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";

/**
 * A mounted plate hanging a little into the left margin, and the imprint as a definition list of
 * sourced lines only. No years of experience (Q44), no invented names.
 */
export function Instructor({ locale }: { locale: Locale }) {
  const c = homeContent[locale].instructor;

  return (
    <section className="py-[var(--tight)]" aria-labelledby="sensei">
      <div className="container-x grid items-end gap-12 lg:grid-cols-12 lg:gap-x-12">
        <Reveal className="lg:col-span-5 lg:-ml-[var(--gutter)]">
          <Plate
            name="kids-group-sensei"
            alt={c.photoAlt}
            caption={c.photoAlt}
            sizes="(min-width: 1200px) 480px, (min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/3]"
            imgClassName="object-[45%_55%]"
          />
        </Reveal>
        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
          <ChapterHead id="sensei" title={c.name} />
          <dl className="mt-[var(--s-6)] border-t border-sumi">
            {c.imprint.map((line) => (
              <div key={line.label} className="grid gap-x-6 border-b border-rule py-3 sm:grid-cols-[11rem_1fr]">
                <dt className="font-ui text-ink-soft">{line.label}</dt>
                <dd>{line.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
