import type { CSSProperties, ReactNode } from "react";

// avoid-ai-design-ignore-file: M1 (used for list cascades and a few blocks only, not every section)

/**
 * Scroll reveals, CSS first. These are plain server components: the content is in the
 * HTML and visible. The hidden pre-state, the transition and the failsafe live in
 * motion.css and exist only when scripting is on and motion is allowed; one tiny
 * client leaf (RevealObserver, mounted in SiteShell) sets `data-in` once per block.
 */

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Rise distance in px. Keep it small; this is a whisper, not a slide (default 8). */
  y?: number;
  /** Extra delay in seconds, on top of the group stagger. */
  delay?: number;
  as?: "div" | "li" | "section" | "header";
};

const DEFAULT_Y = 8;

function revealStyle(y: number, delay: number): CSSProperties | undefined {
  if (y === DEFAULT_Y && delay === 0) return undefined;
  return { "--rv-y": `${y}px`, "--rv-delay": `${delay}s` } as CSSProperties;
}

/** Light fade-and-settle once, when the block first scrolls into view. */
export function Reveal({ children, className, y = DEFAULT_Y, delay = 0, as: Tag = "div" }: RevealProps) {
  return (
    <Tag data-reveal="" className={className} style={revealStyle(y, delay)}>
      {children}
    </Tag>
  );
}

/** Parent for a list whose items should appear in a short cascade (60ms apart, capped at 5). */
export function RevealGroup({ children, className, as: Tag = "ul" }: { children: ReactNode; className?: string; as?: "ul" | "ol" | "div" }) {
  return <Tag className={className}>{children}</Tag>;
}

/** One block of a group. The observer staggers the items that enter the screen together. */
export function RevealItem({ children, className, as: Tag = "li" }: { children: ReactNode; className?: string; as?: "li" | "div" }) {
  return (
    <Tag data-reveal="" className={className}>
      {children}
    </Tag>
  );
}

/**
 * Timetable block. Only its tint layer fills in downward, like ink soaking cloth
 * (a clip-path on ::before in motion.css): the text and the colour band are always readable.
 * The tint colour comes from the kind's `--ink-tint` (see kindStyle in WeekSchedule).
 */
export function InkFill({ children, className, index = 0 }: { children: ReactNode; className?: string; index?: number }) {
  return (
    <div data-ink="" className={className} style={{ "--rv-i": index } as CSSProperties}>
      {children}
    </div>
  );
}
