import type { ReactNode } from "react";

type Props = {
  id: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
};

/**
 * A chapter opening: the double rule, then the H2 and an optional lead. This is
 * the site's only ornament; it replaces every eyebrow label.
 */
export function ChapterHead({ id, title, lead, className = "" }: Props) {
  return (
    <header className={className}>
      <div aria-hidden className="chapter-rule" />
      <h2 id={id} className="mt-6 max-w-[26ch] text-h2">
        {title}
      </h2>
      {lead && <p className="mt-5 max-w-[58ch] text-lead text-ink-soft">{lead}</p>}
    </header>
  );
}
