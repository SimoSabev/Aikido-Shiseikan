import type { ReactNode } from "react";
import { Photo } from "./Media";
import type { PhotoKey } from "@/content/photos";

type Props = {
  /** One calm real photograph from dojo/photos.md, a different one per page. */
  photo: PhotoKey;
  /** Bulgarian (or English) description of what the photo shows. */
  alt: string;
  /** object-position utility that keeps the subject inside the thin band. */
  focus?: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
};

/**
 * Inner-page header, concept "hall": a solid washi ground under the fixed
 * header, ONE calm photographic band with nothing on it, then the H1 and lead
 * in a narrow reading column. No overlay. The title and lead settle in with a
 * CSS animation (page-in, 8px, 0.6s); the text is in the HTML and visible without JS.
 */
export function PageHero({ photo, alt, focus = "object-center", title, lead, children }: Props) {
  return (
    <section className="bg-washi pt-[var(--header-h)]">
      <Photo
        name={photo}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="h-[clamp(8.5rem,22svh,15rem)] md:h-[clamp(11rem,26svh,17rem)]"
        imgClassName={focus}
      />
      <div className="container-x pb-10 pt-8 md:pb-14 md:pt-12">
        <div className="max-w-[46rem]">
          <h1 className="page-in font-display text-[clamp(1.9rem,1.1rem+2.5vw,3.1rem)] font-semibold leading-[1.05] tracking-[-0.03em]">{title}</h1>
          {lead && <div className="page-in-lead mt-5 max-w-[60ch] text-lead text-ink-soft">{lead}</div>}
          {children}
        </div>
      </div>
    </section>
  );
}
