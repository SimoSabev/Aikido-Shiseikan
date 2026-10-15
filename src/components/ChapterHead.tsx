import type { ReactNode } from "react";

type Props = {
  id: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
};

/**
 * A section opening: one 1px ink rule, then the H2 and an optional lead stacked under it.
 * The rule is the site's only ornament; it replaces every eyebrow label.
 */
export function ChapterHead({ id, title, lead, className = "" }: Props) {
  return (
    <header className={className}>
      <div aria-hidden className="chapter-rule" />
      <h2 id={id} className="mt-5 max-w-[24ch] text-h2">
        {title}
      </h2>
      {lead && <p className="mt-4 max-w-[52ch] text-ink-soft">{lead}</p>}
    </header>
  );
}

/**
 * A section with a marginal heading: the ink rule across the page, the H2 in the left columns and
 * the content to its right (stacked on phones).
 */
export function ChapterSplit({ id, title, children }: { id: string; title: ReactNode; children: ReactNode }) {
  return (
    <>
      <div aria-hidden className="chapter-rule" />
      <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:gap-x-12">
        <h2 id={id} className="text-h2 lg:col-span-4">
          {title}
        </h2>
        <div className="lg:col-span-7 lg:col-start-6">{children}</div>
      </div>
    </>
  );
}
