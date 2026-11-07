"use client";

import { useEffect, useRef } from "react";

/**
 * The faint flowing water (観世水) above a page head's wave (`.kz`, v25/heads.css). Its one wide
 * layer drifts (v25/motion.css) only while it is on screen and the tab is visible: this sets `.run`
 * then and takes it off otherwise. Under reduced motion, and without JavaScript, the water is still.
 */
export function FlowingWater() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    let isOnScreen = false;
    const update = () => el.classList.toggle("run", isOnScreen && document.visibilityState === "visible");
    const observer = new IntersectionObserver(([entry]) => {
      isOnScreen = entry.isIntersecting;
      update();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return <div className="kz" ref={ref} aria-hidden="true" />;
}
