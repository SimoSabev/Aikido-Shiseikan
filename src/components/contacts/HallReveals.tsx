"use client";

import { useEffect } from "react";

const OPTIONS: IntersectionObserverInit = { threshold: 0.12, rootMargin: "0px 0px -6% 0px" };

/**
 * The hall's own reveals (concept 25 hall.js, `.hv` in v25/hall.css), once each. A photograph waits
 * fully clipped, and a fully clipped box never reports as visible, so the pair is watched through
 * its frame (.h-ph) and both open from it. The hidden pre-state exists only under html.rvon; the CSS
 * shows anything still waiting after 3s. Renders nothing.
 */
export function HallReveals() {
  useEffect(() => {
    const hall = document.querySelector(".hall");
    if (!hall) return;
    const items = [...hall.querySelectorAll<HTMLElement>(".hv")];
    if (!document.documentElement.classList.contains("rvon") || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }
    const frame = hall.querySelector<HTMLElement>(".h-ph");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const targets = entry.target === frame ? [...entry.target.querySelectorAll(".hv")] : [entry.target];
        targets.forEach((el) => el.classList.add("in"));
        observer.unobserve(entry.target);
      }
    }, OPTIONS);
    if (frame) observer.observe(frame);
    items.filter((el) => !frame?.contains(el)).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
