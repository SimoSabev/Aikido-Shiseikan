"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Children of a .rvl list come in one after another, 90ms apart, the step capped at 6. */
const STAGGER_MS = 90;
const MAX_STEP = 6;

/**
 * The v25 scroll reveals (concept 25 site.js): every `.rv` block and every child of a `.rvl` list
 * gets `.in` once, when it comes into view. The hidden pre-state exists only under html.rvon (set
 * before paint by the inline script in the root layouts: JavaScript on, motion allowed, an observer
 * available). html.rvr tells the CSS failsafe that the observer is running. Renders nothing.
 */
export function Reveals() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    // The not-found page is rendered in the browser, where the inline head script never runs:
    // without "js" the phone menu button stays hidden there and the phone bar never hides.
    root.classList.add("js");
    if (!root.classList.contains("rvon")) return;
    const items = [...document.querySelectorAll<HTMLElement>(".rv:not(.in)")];
    document.querySelectorAll(".rvl").forEach((list) => {
      [...list.children].forEach((child, i) => {
        if (!(child instanceof HTMLElement) || child.classList.contains("in")) return;
        child.classList.add("rv");
        child.style.setProperty("--d", `${Math.min(i, MAX_STEP) * STAGGER_MS}ms`);
        items.push(child);
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );
    items.forEach((el) => observer.observe(el));
    root.classList.add("rvr");
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
