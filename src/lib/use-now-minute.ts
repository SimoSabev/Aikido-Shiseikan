"use client";

import { useSyncExternalStore } from "react";

const MINUTE_MS = 60_000;

/**
 * One clock for the whole page: a single timer, set to fire just after each minute turns, and a
 * refresh when the tab comes back. Every component that asks for the time hears the same tick, so
 * the hero, the week and the hall never disagree about the minute.
 */
const listeners = new Set<() => void>();
let timer: number | undefined;

function notify() {
  listeners.forEach((listener) => listener());
}

function tick() {
  notify();
  timer = window.setTimeout(tick, MINUTE_MS - (Date.now() % MINUTE_MS));
}

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  if (listeners.size === 1) {
    timer = window.setTimeout(tick, MINUTE_MS - (Date.now() % MINUTE_MS));
    document.addEventListener("visibilitychange", notify);
  }
  return () => {
    listeners.delete(onChange);
    if (listeners.size) return;
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", notify);
  };
}

const minuteNow = () => Math.floor(Date.now() / MINUTE_MS);
const noMinute = () => null;

/**
 * The current time, rounded to the minute, for marking "today" and "next class" in the browser.
 * The server (and the first hydration pass) gets null, so the HTML carries no stale marks and
 * nothing mismatches; the marks appear right after hydration and follow the clock.
 */
export function useNowMinute(): Date | null {
  const minute = useSyncExternalStore(subscribe, minuteNow, noMinute);
  return minute === null ? null : new Date(minute * MINUTE_MS);
}
