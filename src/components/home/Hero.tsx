import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { buttonClass } from "@/components/ui";
import { homeContent } from "@/content/home";
import { photos } from "@/content/photos";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";
import { t } from "@/lib/i18n";
import { NextClassRows } from "./NextClassRows";

// avoid-ai-design-ignore-file: SD5 (every headline line gets the same span for the rise; no word is accented)

/** Entrance delay for one element of the hero sequence (see .hero-fade in globals.css). */
const at = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

/**
 * Home hero, "the hall". One full-bleed photograph is the first screen; the
 * offer sits on a SOLID washi panel (no wash or gradient over the photo).
 *
 * Desktop: the photo layer is 120% wide and starts at the left edge, so the
 * throw sits right of the panel at 1440 and at 1024x768 (the hidden fifth is
 * empty wall). Phones: a short photo band, then the panel, with the button and
 * the first two next-class rows inside 390x844.
 *
 * One slow entrance, once, in plain CSS (.hero-* in globals.css): the final
 * state is the natural state, so reduced motion and no JS show it at once.
 */
export function Hero({ locale }: { locale: Locale }) {
  const c = homeContent[locale].hero;
  const d = t(locale);
  const photo = photos["hero-throw-bw-1"];

  return (
    <section className="bg-washi pt-[var(--header-h)]">
      <div className="relative overflow-hidden lg:flex lg:min-h-[max(38rem,calc(100svh-var(--header-h)))] lg:items-end">
        <div
          data-photo=""
          className="hero-photo relative h-[clamp(10rem,22svh,16rem)] lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[120%]"
        >
          <div className="hero-photo-img absolute inset-0">
            <Image
              src={photo.src}
              alt={c.photoAlt}
              fill
              priority
              quality={78}
              sizes="(min-width: 1024px) 120vw, 100vw"
              className="object-cover object-[60%_50%] lg:object-[50%_70%]"
            />
          </div>
        </div>

        <div className="container-x relative w-full">
          <div className="bg-washi pb-6 pt-5 lg:w-[min(38rem,50vw)] lg:rounded-t-[var(--radius-m)] lg:p-8 xl:p-9">
            <p className="hero-fade font-semibold text-ai" style={at(0.2)}>
              {c.kicker}
            </p>

            <h1 className="mt-3 font-display text-[clamp(1.9rem,1.1rem+2.5vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-sumi">
              {c.lines.map((line, i) => (
                <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.16em]">
                  {i > 0 && " "}
                  <span className="hero-line block" style={{ "--i": i } as CSSProperties}>
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p className="hero-fade mt-4 max-w-[34rem] text-lead text-ink-soft" style={at(0.7)}>
              {c.sub}
            </p>

            <div className="hero-fade mt-6 flex flex-wrap items-center gap-x-6 gap-y-0" style={at(0.85)}>
              <Link href="#zapishi-se" data-hero-cta="" className={buttonClass("primary", "", "lg")}>
                {d.cta.freeClass}
              </Link>
              <span className="text-ink-soft">
                {c.phoneLead}{" "}
                <a href={dojo.phoneHref} className="inline-block whitespace-nowrap py-3 font-semibold text-ai underline-offset-4 hover:underline">
                  {dojo.phone}
                </a>
              </span>
            </div>

            <div className="hero-fade mt-4 lg:mt-6" style={at(1)}>
              <p className="mb-1 text-[0.8125rem] font-semibold text-ink-soft">{c.slotsLabel}</p>
              <NextClassRows locale={locale} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
