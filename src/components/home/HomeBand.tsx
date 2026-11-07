import type { CSSProperties } from "react";
import { landingCopy } from "@/content/landing";
import type { Locale } from "@/lib/site";
import { Edge } from "../v25/Edge";
import { Go } from "../v25/Go";

const AFTER_HEADING = { "--d": "90ms" } as CSSProperties;

/** The end of the landing: a strip of seigaiha, then the blue band with the greeting and the CTA unit. */
export function HomeBand({ locale }: { locale: Locale }) {
  const [first, second] = landingCopy[locale].band;
  return (
    <>
      <div className="sg" aria-hidden="true" />
      <section className="band bl on-blue" aria-labelledby="h-band">
        <div className="b-head">
          <h2 id="h-band" className="rv">
            {first}
            <br />
            {second}
          </h2>
        </div>
        <div className="bgo rv" style={AFTER_HEADING}>
          <Go locale={locale} />
        </div>
        <Edge />
      </section>
    </>
  );
}
