import type { CSSProperties } from "react";
import Image from "next/image";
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
 * Home hero, "Поклон". The headline names what we are and with whom; one ruled row carries the
 * offer (for children and adults), the one button with the phone beside it, and the teacher's
 * credentials; then our photograph of a long line of students in seiza opens like a sliding door.
 * Phones: a short strip of the same photograph first, then the words, the button and the next two
 * classes, all inside 390x844. One slow entrance in CSS (motion.css), final state by default.
 */
export function Hero({ locale }: { locale: Locale }) {
  const c = homeContent[locale].hero;
  const d = t(locale);
  const photo = photos["seminar-seiza-bw"];

  return (
    <section className="flex flex-col pt-[var(--header-h)]" aria-labelledby="hero-title">
      <div className="container-x pt-5 lg:pt-12">
        <p className="hero-in text-[1.0625rem] font-medium text-ink-soft" style={delay(0.05)}>
          {c.kicker}
        </p>
        <h1 id="hero-title" className="mt-2 text-h1 font-medium">
          {c.lines.map((line, i) => (
            <span key={line} className="mask">
              <span className="mask-line hero-line" style={{ "--i": i } as CSSProperties}>
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-5 grid gap-x-10 gap-y-5 border-t border-sumi pt-5 lg:mt-9 lg:grid-cols-3 lg:pt-6">
          <div className="hero-up" style={delay(0.35)}>
            <p className="text-[clamp(1.375rem,1.15rem+0.8vw,1.75rem)] font-medium leading-tight tracking-[-0.015em] text-ai">{c.offer}</p>
            <p className="mt-2 max-w-[34ch] text-ink-soft">{c.audience}</p>
          </div>

          <div className="hero-up" style={delay(0.42)}>
            <Link href="#zapishi-se" data-hero-cta="" className="btn btn-lg w-full sm:w-auto">
              {d.cta.freeClass}
            </Link>
            <p className="mt-1 text-[1.0625rem] text-ink-soft">
              {c.phoneLead}{" "}
              <a href={dojo.phoneHref} className="inline-flex min-h-11 items-center whitespace-nowrap font-semibold text-ai underline underline-offset-4">
                {dojo.phone}
              </a>
            </p>
          </div>

          <div className="hero-up max-lg:order-last" style={delay(0.49)}>
            <p className="max-w-[36ch] text-[1.0625rem] leading-relaxed">
              {c.credentials}
            </p>
          </div>

          <div className="hero-up lg:hidden" style={delay(0.56)}>
            <p className="mb-2 text-[0.9375rem] font-medium text-ink-soft">{c.slotsLabel}</p>
            <NextClasses locale={locale} limit={2} />
          </div>
        </div>
      </div>

      <figure data-photo="" className="hero-door relative mt-8 h-[clamp(14rem,36svh,30rem)] overflow-hidden max-lg:order-first max-lg:mt-0 max-lg:h-[clamp(9rem,21svh,12rem)]">
        <Image
          src={photo.src}
          alt={c.photoAlt}
          fill
          priority
          fetchPriority="high"
          quality={80}
          sizes="100vw"
          className="object-cover object-[50%_55%]"
        />
      </figure>
    </section>
  );
}
