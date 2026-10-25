import type { CSSProperties } from "react";
import { getImageProps } from "next/image";
import Link from "next/link";
import { NextClasses } from "@/components/schedule/NextClasses";
import { homeContent } from "@/content/home";
import { photos } from "@/content/photos";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";
import { t } from "@/lib/i18n";

// avoid-ai-design-ignore-file: SD5 (every headline line gets the same mask for the rise; no word is accented)

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/**
 * Art direction: a tall portrait of the throw under the 合氣道 scroll beside the words on desktop,
 * a landscape crop of the same throw across the top on phones. One <picture>, one download.
 */
function HeroPicture({ alt }: { alt: string }) {
  const tall = photos["throw-bw-7"];
  const wide = photos["hero-throw-bw-1"];
  const common = { alt, quality: 75 };
  const {
    props: { srcSet: tallSet },
  } = getImageProps({ ...common, src: tall.src, width: tall.width, height: tall.height, sizes: "(min-width: 1240px) 420px, 34vw" });
  const {
    props: { srcSet: wideSet, ...img },
  } = getImageProps({ ...common, src: wide.src, width: wide.width, height: wide.height, sizes: "100vw", priority: true });

  return (
    <picture>
      <source media="(min-width: 64rem)" srcSet={tallSet} sizes="(min-width: 1240px) 420px, 34vw" />
      <source srcSet={wideSet} sizes="100vw" />
      <img {...img} alt={alt} className="absolute inset-0 h-full w-full object-cover object-[62%_24%] lg:object-[50%_38%]" />
    </picture>
  );
}

/**
 * Home hero, v3.1. The headline names what we are and with whom; the offer for children and adults
 * in the logo's wave blue; the one button with the phone; the next classes; the teacher's credentials.
 * Beside it, our photograph of the throw under the scroll unrolls from the top like a kakemono.
 * Phones: a landscape strip of the same throw first, then the words, the button, the next classes, the credentials.
 */
export function Hero({ locale }: { locale: Locale }) {
  const c = homeContent[locale].hero;
  const d = t(locale);

  return (
    <section className="pt-[var(--header-h)]" aria-labelledby="hero-title">
      <div className="container-x lg:grid lg:grid-cols-12 lg:gap-x-12 lg:py-12">
        <figure data-photo="" className="hero-scroll relative -mx-[var(--gutter)] h-[clamp(10rem,24svh,13rem)] overflow-hidden lg:order-last lg:mx-0 lg:col-span-4 lg:h-auto lg:min-h-[36rem]">
          <HeroPicture alt={c.photoAlt} />
        </figure>

        <div className="pb-6 pt-5 lg:col-span-8 lg:pb-0 lg:pt-4">
          <p className="hero-in text-[1.0625rem] font-medium text-ink-soft" style={delay(0.05)}>
            {c.kicker}
          </p>
          <h1 id="hero-title" className="mt-2 text-[clamp(2.375rem,0.9rem+3.4vw,4rem)] font-medium leading-[1.02] tracking-[-0.035em]">
            {c.lines.map((line, i) => (
              <span key={line} className="mask">
                <span className="mask-line hero-line" style={{ "--i": i } as CSSProperties}>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div className="hero-up mt-6 border-l-4 border-logo pl-5" style={delay(0.35)}>
            <p className="text-[clamp(1.375rem,1.1rem+0.9vw,1.875rem)] font-medium leading-tight tracking-[-0.015em] text-ai">{c.offer}</p>
            <p className="mt-1.5 max-w-[44ch] text-ink-soft">{c.audience}</p>
          </div>

          <div className="hero-up mt-7 flex flex-wrap items-center gap-x-6 gap-y-2" style={delay(0.42)}>
            <Link href="#zapishi-se" data-hero-cta="" className="btn btn-lg w-full sm:w-auto">
              {d.cta.freeClass}
            </Link>
            <p className="text-[1.0625rem] text-ink-soft">
              {c.phoneLead}{" "}
              <a href={dojo.phoneHref} className="inline-flex min-h-11 items-center whitespace-nowrap font-semibold text-ai underline underline-offset-4">
                {dojo.phone}
              </a>
            </p>
          </div>

          <div className="hero-up mt-7" style={delay(0.49)}>
            <p className="mb-2 text-[0.9375rem] font-semibold">{c.slotsLabel}</p>
            <NextClasses locale={locale} className="lg:[&_.nx-list]:grid-cols-3" />
          </div>

          <p className="hero-up mt-8 max-w-[56ch] border-t border-rule pt-4 text-[1.0625rem] leading-relaxed text-ink-soft" style={delay(0.56)}>
            {c.credentials}
          </p>
        </div>
      </div>
    </section>
  );
}
