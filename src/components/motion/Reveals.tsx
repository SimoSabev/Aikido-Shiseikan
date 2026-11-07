"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Children of a .rvl list come in one after another, 90ms apart, the step capped at 6. */
const STAGGER_MS = 90;
const MAX_STEP = 6;
/** What waits to come in: `.rv` blocks (motion.css) and the hall's `.hv` frames (hall.css). */
const WAITING = ".rv:not(.in), .hv:not(.in)";
/**
 * A frame opens everything waiting inside it at once. The hall's photographs need it: a fully
 * clipped box never reports as visible, so the pair is watched through its frame (.h-ph).
 */
const FRAME = "[data-rv-frame]";
const OPTIONS: IntersectionObserverInit = { threshold: 0.08, rootMargin: "0px 0px -4% 0px" };

/** Every child of a .rvl list becomes a .rv block with its stagger delay. */
function staggerLists(): void {
  document.querySelectorAll(".rvl").forEach((list) => {
    [...list.children].forEach((child, i) => {
      if (!(child instanceof HTMLElement) || child.classList.contains("in")) return;
      child.classList.add("rv");
      child.style.setProperty("--d", `${Math.min(i, MAX_STEP) * STAGGER_MS}ms`);
    });
  });
}

/**
 * The scroll reveals: every `.rv` block, every child of a `.rvl` list and every `.hv` frame of the
 * hall gets `.in` once, when it (or its `[data-rv-frame]`) comes into view. The hidden pre-state
 * exists only under html.rvon (set before paint by the inline script in the root layouts:
 * JavaScript on, motion allowed, an observer available). html.rvr tells the CSS failsafe that the
 * observer is running; it is taken off again when the page changes, so the failsafe re-arms for
 * every navigation. Renders nothing.
 */
export function Reveals() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    // The not-found page is rendered in the browser, where the inline head script never runs:
    // without "js" the phone menu button stays hidden there and the phone bar never hides.
    root.classList.add("js");
    if (!root.classList.contains("rvon")) return;

    staggerLists();
    const frames = [...document.querySelectorAll<HTMLElement>(FRAME)];
    const items = [...document.querySelectorAll<HTMLElement>(WAITING)].filter((el) => !el.closest(FRAME));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const targets = entry.target.matches(FRAME) ? [...entry.target.querySelectorAll(WAITING)] : [entry.target];
        targets.forEach((el) => el.classList.add("in"));
        observer.unobserve(entry.target);
      }
    }, OPTIONS);
    [...frames, ...items].forEach((el) => observer.observe(el));
    root.classList.add("rvr");
    return () => {
      observer.disconnect();
      root.classList.remove("rvr");
    };
  }, [pathname]);

  return null;
}
