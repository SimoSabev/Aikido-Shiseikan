import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { PageHeadImage } from "@/content/heads";
import { shellCopy } from "@/content/navigation";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { FlowingWater } from "../motion/FlowingWater";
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
  /** the darkened dojo photograph; leave it out on a page with little on it for the short head on the blue plane (.sm) */
  image?: PageHeadImage;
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

/** Where the photograph is cut: --pos on wide screens, --posm on phones. */
function photoPosition(image: PageHeadImage): CSSProperties {
  return { "--pos": image.pos ?? "50% 50%", "--posm": image.posm ?? image.pos ?? "50% 50%" } as CSSProperties;
}

/**
 * The head of every inner page (`.phead`): a darkened black-and-white dojo photograph,
 * the path home, the title word by word out of its mask, one line, one row of facts, the soft wave.
 * Without an image it is the short head (`.sm`) on the plain blue plane, with the same entrance.
 * The page's only <h1> has id "h1" and labels the section.
 */
export function PageHead({ locale, title, image, crumbs, lead, facts, go, hasFlowingWater = false, next, className }: Props) {
  const classes = ["phead", "bl", "on-blue", image ? "" : "sm", hasFlowingWater ? "kzs" : "", className ?? ""].filter(Boolean).join(" ");
  const wave = next ? ({ "--next": next } as CSSProperties) : undefined;
  const words = title.split(/\s+/).filter(Boolean);
  const shell = shellCopy[locale];

  return (
    <section className={classes} style={wave} aria-labelledby="h1">
      {image && (
        <div className="ph-bg" style={photoPosition(image)} aria-hidden="true">
          <Image src={image.src} width={image.width} height={image.height} alt="" sizes="100vw" preload fetchPriority="high" loading="eager" />
        </div>
      )}
      {hasFlowingWater && <FlowingWater />}
      <nav className="crumb" aria-label={shell.crumbLabel}>
        <ol>
          <li>
            <Link href={localePath(locale, "/")}>{shell.crumbHome}</Link>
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
