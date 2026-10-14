import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { NextClassLine } from "@/components/NextClassLine";
import { buttonClass } from "@/components/ui";
import { homeContent } from "@/content/home";
import { photos } from "@/content/photos";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";
import { t } from "@/lib/i18n";

// avoid-ai-design-ignore-file: SD5 (every headline line gets the same span for the rise; no word is accented)

/**
 * Home hero, "the sheet". One full-bleed black and white photograph; the offer is printed on a
 * flush, square-cornered sheet of paper that runs the full height at the left (no card, no wash
 * or gradient over the photo): the dojo name, the headline, one sentence, the one button, the
 * phone and ONE plain line with the next class.
 *
 * Desktop: the photo layer is 120% wide and starts at the left edge, so the throw sits right of
 * the sheet at 1440 and at 1024x768. Phones: a short photo band, then the sheet, with the button,
 * the phone and the next-class line inside 390x844.
 *
 * One slow entrance, once, in plain CSS (.hero-* in motion.css): the paper veil lifts off the
 * photo, then the name, the headline lines, the sentence, the button and the class line follow
 * in reading order. The final state is the natural state, so reduced motion and no JS show it at once.
 */
export function Hero({ locale }: { locale: Locale }) {
  const c = homeContent[locale].hero;
  const d = t(locale);
  const photo = photos["hero-throw-bw-1"];

  return (
    <section className="bg-washi pt-[var(--header-h)]">
      <div className="relative overflow-hidden lg:flex lg:min-h-[max(40rem,calc(100svh-var(--header-h)))]">
        <div
          data-photo=""
          className="hero-photo relative h-[clamp(9rem,20svh,16rem)] lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[120%]"
        >
          <div className="hero-photo-img absolute inset-0">
            <Image
              src={photo.src}
              alt={c.photoAlt}
              fill
              priority
              fetchPriority="high"
              quality={78}
              sizes="(min-width: 1024px) 120vw, 100vw"
              className="object-cover object-[60%_50%] lg:object-[50%_70%]"
            />
          </div>
        </div>

        <div className="relative bg-washi px-[var(--gutter)] pb-8 pt-6 lg:flex lg:w-[calc(var(--pad)+min(34rem,42vw)+var(--s-7))] lg:flex-col lg:justify-center lg:py-[var(--s-8)] lg:pl-[var(--pad)] lg:pr-[var(--s-7)] lg:[--pad:max(var(--gutter),calc((100%-1200px)/2+var(--gutter)))]">
          <p className="hero-kicker font-ui text-[1.0625rem] font-medium text-ink-soft">{c.kicker}</p>

          <h1 className="mt-3 text-h1">
            {c.lines.map((line, i) => (
              <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.16em]">
                {i > 0 && " "}
                <span className="hero-line block" style={{ "--i": i } as CSSProperties}>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-sub mt-4 max-w-[32rem] text-lead text-ink-soft max-sm:text-[1.1875rem]">{c.sub}</p>

          <div className="hero-cta mt-6 flex flex-wrap items-center gap-x-6">
            <Link href="#zapishi-se" data-hero-cta="" className={buttonClass("", "lg")}>
              {d.cta.freeClass}
            </Link>
            <span className="font-ui text-[1.0625rem] text-ink-soft">
              {c.phoneLead}{" "}
              <a href={dojo.phoneHref} className="inline-block whitespace-nowrap py-3 font-semibold text-ai underline underline-offset-4">
                {dojo.phone}
              </a>
            </span>
          </div>

          <NextClassLine locale={locale} className="hero-cell mt-2 lg:mt-4" />
        </div>
      </div>
    </section>
  );
}
