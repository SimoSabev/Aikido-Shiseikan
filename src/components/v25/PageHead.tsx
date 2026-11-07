import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { PageHeadImage } from "@/content/heads";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { Edge } from "./Edge";

// avoid-ai-design-ignore-file: SD5 (every title word gets the same mask for the rise; no word is accented)

export interface Crumb {
  label: string;
  /** locale-free path; leave it out on the current page */
  path?: string;
}

type Props = {
  locale: Locale;
  title: string;
  image: PageHeadImage;
  /** the path above the title, after "Начало"; the last one is the current page */
  crumbs: readonly Crumb[];
  lead?: ReactNode;
  /** the row of real facts under the hairline: <li> items for <ul class="hf"> */
  facts?: ReactNode;
  /** a CTA unit in the facts row instead (pass <Go className="hf" />) */
  go?: ReactNode;
  /** faint flowing water (観世水) above the wave, as on the Sensei page */
  hasFlowingWater?: boolean;
  /** the colour the wave runs into, when the section below is not white, e.g. "var(--tint2)" */
  next?: string;
  /** extra classes on the section, e.g. "pp" for a post */
  className?: string;
};

const HOME = { bg: "Начало", en: "Home" } as const;
const PATH_LABEL = { bg: "Пътека", en: "Breadcrumb" } as const;

/**
 * The head of every inner page (concept 25 `.phead`): a darkened black-and-white dojo photograph,
 * the path home, the title word by word out of its mask, one line, one row of facts, the soft wave.
 * The page's only <h1> has id "h1" and labels the section.
 */
export function PageHead({ locale, title, image, crumbs, lead, facts, go, hasFlowingWater = false, next, className }: Props) {
  const classes = ["phead", "bl", "on-blue", hasFlowingWater ? "kzs" : "", className ?? ""].filter(Boolean).join(" ");
  const position = { "--pos": image.pos ?? "50% 50%", "--posm": image.posm ?? image.pos ?? "50% 50%" } as CSSProperties;
  const wave = next ? ({ "--next": next } as CSSProperties) : undefined;
  const words = title.split(/\s+/).filter(Boolean);

  return (
    <section className={classes} style={wave} aria-labelledby="h1">
      <figure className="ph-bg" style={position}>
        <Image src={image.src} width={image.width} height={image.height} alt="" sizes="100vw" preload fetchPriority="high" loading="eager" />
      </figure>
      {hasFlowingWater && <div className="kz" aria-hidden="true" />}
      <nav className="crumb" aria-label={PATH_LABEL[locale]}>
        <ol>
          <li>
            <Link href={localePath(locale, "/")}>{HOME[locale]}</Link>
          </li>
          {crumbs.map((crumb) => (
            <li key={crumb.label}>
              {crumb.path ? <Link href={localePath(locale, crumb.path)}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <h1 id="h1">
        {words.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            {i > 0 && " "}
            <span className="hw">
              <span>{word}</span>
            </span>
          </Fragment>
        ))}
      </h1>
      {lead && <p className="lead">{lead}</p>}
      {facts && <ul className="hf">{facts}</ul>}
      {go}
      <Edge />
    </section>
  );
}
