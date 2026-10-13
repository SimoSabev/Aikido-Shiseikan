import { Photo } from "@/components/Media";
import { Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";

/** One large photograph and a short, sourced text. No years of experience (Q44). */
export function Instructor({ locale }: { locale: Locale }) {
  const c = homeContent[locale].instructor;

  return (
    <section className="bg-white py-[var(--section)]" aria-labelledby="sensei">
      <div className="container-x grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-8">
          <Photo
            name="kids-group-sensei"
            alt={c.photoAlt}
            sizes="(min-width: 1320px) 830px, (min-width: 1024px) 62vw, 100vw"
            className="aspect-[4/3] rounded-[var(--radius-m)]"
            imgClassName="object-[45%_55%]"
          />
        </Reveal>
        <Reveal className="lg:col-span-4" delay={0.1}>
          <h2 id="sensei" className="text-h2">
            {c.name}
          </h2>
          <p className="mt-3 text-lg font-semibold text-ai">{c.rank}</p>
          {c.text.map((line) => (
            <p key={line} className="mt-5 text-ink-soft">
              {line}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
