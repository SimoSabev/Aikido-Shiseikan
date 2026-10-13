import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { UpcomingSlots } from "@/components/UpcomingSlots";
import { buttonClass } from "@/components/ui";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

type Props = {
  locale: Locale;
  /** Dojo name line above the headline (keeps the name visible and in the page text). */
  kicker: string;
  /** The offer, one entry per headline line. */
  lines: readonly string[];
  sub: string;
  photo: { src: string; alt: string };
};

const copy = {
  bg: { slots: "Най-близки тренировки", call: "или се обади" },
  en: { slots: "Next classes", call: "or call" },
} as const;

// avoid-ai-design-ignore-file: SD5 (every headline line gets the same span for the rise; no word is accented)

/** Entrance delay for one element of the hero sequence (see .hero-fade in globals.css). */
const at = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

/**
 * Home hero. Light: the real dojo photograph is the ground, the wall behind
 * the throw carries the type. The headline is the offer; under it the action,
 * then the dojo's real week: the next classes, each opening the form with that
 * class chosen.
 *
 * One slow entry, once per visit, in plain CSS so it runs from the first paint
 * (no wait for hydration) and reduced-motion / no-JS visitors get the final
 * frame: the photo opens like a shoji sliding back while it settles from a
 * slight zoom, the headline rises line by line, the rest follows.
 */
export function Hero({ locale, kicker, lines, sub, photo }: Props) {
  const c = copy[locale];
  const d = t(locale);

  return (
    <section className="relative isolate overflow-hidden bg-washi">
      {/* ---- the photograph: a band under the header on phones, the whole ground from sm up (aligned to the content column on wide screens) ---- */}
      <div className="absolute inset-x-0 top-[var(--header-h)] -z-20 h-[32svh] sm:bottom-0 sm:left-[max(0px,calc((100%-1320px)/2))] sm:top-0 sm:h-auto">
        {/* only the photo is clipped; the washi fade above it hides the moving edge */}
        <div className="hero-photo absolute inset-0">
          <div className="hero-photo-img absolute inset-0">
            <Image src={photo.src} alt={photo.alt} fill priority sizes="100vw" className="object-cover object-[58%_50%] sm:object-left" />
          </div>
        </div>
        {/* phones: the band dissolves into the page */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-washi sm:hidden" />
        {/* sm+: the wall turns into washi behind the type; no dark overlay */}
        <div
          aria-hidden
          className="absolute inset-0 hidden bg-[linear-gradient(90deg,#f4f7f9_0%,rgb(244_247_249/0.9)_30%,rgb(244_247_249/0.35)_50%,transparent_62%)] sm:block"
        />
      </div>

      <div className="container-x relative flex min-h-[100svh] flex-col pb-10 pt-[calc(var(--header-h)+32svh-0.5rem)] sm:justify-center sm:pb-16 sm:pt-[calc(var(--header-h)+2rem)]">
        <div className="max-w-[44rem]">
          <p className="hero-fade text-[1rem] font-semibold text-ai" style={at(0.2)}>
            {kicker}
          </p>

          <h1 className="mt-4 font-display text-[clamp(1.9rem,0.4rem+7.6vw,2.6rem)] font-semibold sm:text-[clamp(2.6rem,0.9rem+4.6vw,5rem)] leading-[0.98] tracking-[-0.035em] text-sumi">
            {lines.map((l, i) => (
              <span key={l} className="-mb-[0.1em] block overflow-hidden pb-[0.16em]">
                {i > 0 && " "}
                <span className="hero-line block" style={{ "--i": i } as CSSProperties}>
                  {l}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-fade mt-6 max-w-[34rem] text-[clamp(1rem,0.95rem+0.3vw,1.2rem)] leading-relaxed text-ink-soft" style={at(0.7)}>
            {sub}
          </p>

          <div className="hero-fade mt-8 flex flex-wrap items-center gap-x-6 gap-y-1" style={at(0.85)}>
            <Link href={localePath(locale, "/free-training")} className={buttonClass("primary", "", "lg")}>
              {d.cta.freeClass}
            </Link>
            <span className="text-ink-soft">
              {c.call}{" "}
              <a href={dojo.phoneHref} className="inline-block whitespace-nowrap py-3 font-semibold text-ai underline-offset-4 hover:underline">
                {dojo.phone}
              </a>
            </span>
          </div>

          <div className="hero-fade mt-10 max-w-[40rem]" style={at(1)}>
            <p className="mb-3 text-[0.8125rem] font-semibold text-ink-soft">{c.slots}</p>
            <UpcomingSlots locale={locale} />
          </div>
        </div>
      </div>
    </section>
  );
}
