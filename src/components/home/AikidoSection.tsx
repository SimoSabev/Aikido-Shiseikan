import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { timeLines } from "@/lib/schedule-text";

/**
 * What aikido is here, in the dojo's own words, set large on the left; who trains, as an index on
 * the right: each audience with its real times from the timetable and a link to its notes.
 */
export function AikidoSection({ locale }: { locale: Locale }) {
  const c = homeContent[locale];

  return (
    <section className="py-[var(--pause)]" aria-labelledby="path">
      <div className="container-x grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <h2 id="path" className="text-[1.0625rem] font-semibold text-ink-soft">
            {c.path.title}
          </h2>
          <p className="mt-5 text-[clamp(1.5rem,1.1rem+1.5vw,2.375rem)] font-medium leading-[1.25] tracking-[-0.02em]">{c.path.statement}</p>
          <p className="mt-6 max-w-[52ch] text-ink-soft">{c.path.intro}</p>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={0.08}>
          <h3 className="text-[1.0625rem] font-semibold text-ink-soft">{c.path.audiencesLabel}</h3>
          <ul className="mt-4 border-t border-sumi">
            {c.audiences.map((a) => (
              <li key={a.id} className="border-b border-rule">
                <Link href={`${localePath(locale, "/програма")}#${a.id}`} className="group block py-5">
                  <span className="flex items-center justify-between gap-4">
                    <span className="text-h3 underline-offset-4 group-hover:underline">{a.title}</span>
                    <ArrowRight size={20} weight="light" aria-hidden className="flex-none text-ink-soft transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-1 block text-ink-soft">{a.sentence}</span>
                  <span className="mt-2 block space-y-0.5 text-[0.9375rem]">
                    {a.kinds.flatMap((k) => timeLines(k, locale)).map((line) => (
                      <span key={`${line.kind}-${line.time}`} data-kind={line.kind} className="flex items-center gap-2.5">
                        <span aria-hidden className="kind-square" />
                        <span>
                          {line.days}, <span className="tabular-nums">{line.time}</span>
                        </span>
                      </span>
                    ))}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
