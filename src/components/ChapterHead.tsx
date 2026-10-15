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
