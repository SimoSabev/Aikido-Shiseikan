/**
 * Runs in <head> before the first paint (both root layouts): `js` on <html> turns the entrance
 * motion on, `rvon` adds the hidden pre-state of the scroll reveals, but only when motion is
 * allowed and IntersectionObserver exists. Without it every element simply shows its final state.
 */
export const FLAGS_SCRIPT =
  '(function(R){R.classList.add("js");if(window.matchMedia&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver" in window)R.classList.add("rvon")})(document.documentElement)';
