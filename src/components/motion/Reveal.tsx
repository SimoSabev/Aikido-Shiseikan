"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";
import type { Variants } from "motion/react";

/** Strong ease-out (Emil Kowalski's UI curve). */
const EASE = [0.23, 1, 0.32, 1] as const;

/** Site-wide: honour the OS "reduce motion" setting for every Motion animation. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

// avoid-ai-design-ignore-file: M1 (used for list cascades + inner-page titles only, not every section)
type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Rise distance in px — keep it small; this is a whisper, not a slide. */
  y?: number;
  delay?: number;
  as?: "div" | "li" | "section" | "header";
};

/** Light fade-and-settle once, when the block first scrolls into view. */
export function Reveal({ children, className, y = 10, delay = 0, as = "div" }: RevealProps) {
  const Tag = motion[as];
  return (
    <Tag
      data-reveal=""
      className={className}
      initial={{ opacity: 0, transform: `translateY(${y}px)` }}
      whileInView={{ opacity: 1, transform: "translateY(0px)" }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, transform: "translateY(10px)" },
  show: { opacity: 1, transform: "translateY(0px)", transition: { duration: 0.5, ease: EASE } },
};

/** Parent for a list whose items should appear in a short cascade (capped by count). */
export function RevealGroup({ children, className, as = "ul" }: { children: ReactNode; className?: string; as?: "ul" | "ol" | "div" }) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={groupVariants} initial="hidden" whileInView="show" viewport={{ once: true, amount: "some" }}>
      {children}
    </Tag>
  );
}

export function RevealItem({ children, className, as = "li" }: { children: ReactNode; className?: string; as?: "li" | "div" }) {
  const Tag = motion[as];
  return (
    <Tag data-reveal="" className={className} variants={itemVariants}>
      {children}
    </Tag>
  );
}

/**
 * Timetable block: colour "fills" downward like ink soaking cloth.
 * The in-view trigger sits on an unclipped wrapper — Chromium's
 * IntersectionObserver honours the target's own clip-path, so a fully
 * clipped element would never count as visible.
 */
export function InkFill({ children, className, index = 0 }: { children: ReactNode; className?: string; index?: number }) {
  return (
    <motion.div className="h-full" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}>
      <motion.div
        data-reveal=""
        className={className}
        variants={{
          hidden: { clipPath: "inset(0 0 100% 0 round 2px)" },
          show: {
            clipPath: "inset(0 0 0% 0 round 2px)",
            transition: { duration: 0.6, ease: EASE, delay: Math.min(index, 10) * 0.05 },
          },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
