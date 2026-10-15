import type { ReactNode } from "react";
import { Plate } from "./Media";
import type { PhotoKey } from "@/content/photos";

export type HeadPlate = {
  photo: PhotoKey;
  /** Factual description; it is also the caption. */
  alt: string;
  /** object-position utility that keeps the subject in the crop. */
  focus?: string;
  /** Aspect-ratio utility for the crop (default 4/3). */
  aspect?: string;
  /** "right" and "left" hang the plate into the margin on desktop; "below" spans the page under the lead. */
  at?: "right" | "left" | "below";
};

type Props = {
  title: ReactNode;
  lead?: ReactNode;
  /** Whatever belongs under the lead: the next class, a filter row. */
  children?: ReactNode;
  plate?: HeadPlate;
  /** Without a plate: the lead (and children) sit to the right of the title instead of under it. */
  isSplit?: boolean;
};

/**
 * Inner-page head, type first: the ink rule, the H1, a lead. Without a plate it is
 * pure type; with one, a monochrome photograph hangs in the margin on desktop and sits under
 * the lead on phones. 96px above (below the fixed header) and 72px below, from the spacing tokens.
 * The title and lead settle in with a CSS animation; the text is in the HTML and visible without JS.
 */
export function PageHero({ title, lead, children, plate, isSplit = false }: Props) {
  const at = plate?.at ?? "right";
  const hasSidePlate = plate !== undefined && at !== "below";
  const isSideBySide = hasSidePlate || isSplit;

  return (
    <section className="pb-[var(--s-8)] pt-[calc(var(--header-h)+var(--s-6))] md:pt-[calc(var(--header-h)+2*var(--s-7))]">
      <div className="container-x">
        <div aria-hidden className="chapter-rule" />
        <div className={`mt-[var(--s-6)] grid gap-x-12 gap-y-8 ${isSideBySide ? "lg:grid-cols-12" : ""}`}>
          <div className={isSideBySide ? `lg:col-span-7 ${at === "left" && hasSidePlate ? "lg:col-start-6" : ""}` : "max-w-[46rem]"}>
            <h1 className="page-in text-[clamp(2.25rem,1.4rem+3vw,4rem)] font-medium leading-[1.04]">{title}</h1>
            {!isSplit && lead && <div className="page-in-lead mt-5 max-w-[52ch] text-lead text-ink-soft">{lead}</div>}
            {!isSplit && children}
          </div>

          {isSplit && (
            <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
              {lead && <div className="page-in-lead max-w-[44ch] text-lead text-ink-soft">{lead}</div>}
              {children}
            </div>
          )}

          {plate && (
            <Plate
              name={plate.photo}
              alt={plate.alt}
              caption={plate.alt}
              sizes={at === "below" ? "(min-width: 1200px) 1136px, 100vw" : "(min-width: 1200px) 380px, (min-width: 1024px) 34vw, 100vw"}
              className={plate.aspect ?? "aspect-[4/3]"}
              imgClassName={plate.focus}
              figureClassName={
                at === "right"
                  ? "lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:-mr-[var(--gutter)] lg:self-end"
                  : at === "left"
                    ? "lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:-ml-[var(--gutter)] lg:self-end"
                    : "lg:col-span-12 mt-[var(--s-4)]"
              }
            />
          )}
        </div>
      </div>
    </section>
  );
}
