import type { ReactNode } from "react";
import { Reveal } from "./motion/Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
};

/** Calm inner-page header: title, lead and an optional photo. */
export function PageHero({ eyebrow, title, lead, children }: Props) {
  return (
    <section className="relative isolate overflow-hidden pb-14 pt-[calc(var(--header-h)+3.5rem)] md:pb-20 md:pt-[calc(var(--header-h)+5rem)]">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-6 max-w-4xl text-h1">{title}</h1>
          {lead && <div className="mt-6 max-w-2xl text-lead text-ink-soft">{lead}</div>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
