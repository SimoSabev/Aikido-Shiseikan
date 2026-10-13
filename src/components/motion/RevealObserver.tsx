"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** A block counts as seen when 15% of it is visible, with the bottom 8% of the screen not counting. */
const THRESHOLD = 0.15;
const ROOT_MARGIN = "0px 0px -8% 0px";
/** Items that enter together are staggered 60ms apart in CSS; the index stops growing at 5. */
const MAX_STAGGER_INDEX = 5;
/** Same moment as the CSS failsafe: after this the hidden pre-state has already been lifted. */
const FAILSAFE_MS = 3000;

/** True after the first scan: later route changes always animate normally. */
let hasScanned = false;

const BLOCKS = "[data-reveal]:not([data-in]), [data-ink]:not([data-in])";

/**
 * The only JavaScript behind the scroll reveals: one IntersectionObserver (no scroll
 * listener) that sets `data-in` once per block. Mounted once in SiteShell; it re-scans
 * after every route change. Renders nothing.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const blocks = [...document.querySelectorAll<HTMLElement>(BLOCKS)];
    const showNow = () => blocks.forEach((el) => el.setAttribute("data-in", ""));

    // No observer support, or a very slow first load where the failsafe already showed everything:
    // do not hide it again.
    const isLateFirstScan = !hasScanned && performance.now() > FAILSAFE_MS;
    hasScanned = true;
    if (!("IntersectionObserver" in window) || isLateFirstScan) {
      showNow();
      root.setAttribute("data-rv-ready", "");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let index = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          // The timetable sets its own diagonal stagger; everything else counts within this batch.
          if (!el.style.getPropertyValue("--rv-i")) el.style.setProperty("--rv-i", String(Math.min(index++, MAX_STAGGER_INDEX)));
          el.setAttribute("data-in", "");
          observer.unobserve(el);
        }
      },
      { threshold: THRESHOLD, rootMargin: ROOT_MARGIN },
    );
    blocks.forEach((el) => observer.observe(el));
    root.setAttribute("data-rv-ready", "");

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
