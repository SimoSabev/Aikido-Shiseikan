import Image from "next/image";
import type { CSSProperties } from "react";
import { HERO_PHOTO, landingCopy } from "@/content/landing";
import type { Locale } from "@/lib/site";
import { Edge } from "../v25/Edge";
import { Go } from "../v25/Go";
import { Icon } from "../v25/Icon";
import { NextClassFact } from "../v25/NextClassFact";

// avoid-ai-design-ignore-file: SD5 (the one word of the headline is drawn letter by letter, by design)

/** --i orders the entrance: letters 45ms apart, then the lines 60ms apart (v25/motion.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * The landing's first screen (concept 25): the darkened photograph of Sensei's throw under the
 * 合氣道 scroll across the whole plane, the word АЙКИДО rising letter by letter, the teacher's name,
 * the offer, the one CTA unit, three facts (the next class is filled in by the browser) and the wave.
 */
export function HomeHero({ locale }: { locale: Locale }) {
  const c = landingCopy[locale].hero;
  const letters = [...c.word.toUpperCase()];

  return (
    <section className="hero bl on-blue" aria-labelledby="h1">
      <figure className="hero-bgp">
        <Image
          src={HERO_PHOTO.src}
          width={HERO_PHOTO.width}
          height={HERO_PHOTO.height}
          alt={c.photoAlt}
          sizes="100vw"
          preload
          fetchPriority="high"
          loading="eager"
        />
      </figure>
      <div className="hero-t">
        <p className="kick hr" style={step(0)}>
          {c.kicker}
        </p>
        <h1 id="h1">
          <span className="h1-w" aria-hidden="true">
            {letters.map((letter, i) => (
              <span key={i} className="l" style={step(i)}>
                {letter}
              </span>
            ))}
          </span>
          <span className="sr">{c.word}</span>{" "}
          <span className="h1-r hr" style={step(1)}>
            {c.rest}
          </span>
        </h1>
        <p className="offer hr" style={step(2)}>
          {c.offer}
        </p>
        <div className="hr" style={step(3)}>
          <Go locale={locale} />
        </div>
        <ul className="facts hr" style={step(4)}>
          <NextClassFact locale={locale} />
          <li>
            <Icon name="shirt" />
            <span>{c.kit}</span>
          </li>
          <li>
            <Icon name="medal" />
            <span>{c.credentials}</span>
          </li>
        </ul>
      </div>
      <Edge />
    </section>
  );
}
