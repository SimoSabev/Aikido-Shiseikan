"use client";

import { useSyncExternalStore } from "react";

const MINUTE_MS = 60_000;

function subscribe(onChange: () => void): () => void {
  const id = window.setInterval(onChange, MINUTE_MS);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(id);
    document.removeEventListener("visibilitychange", onChange);
  };
}

const minuteNow = () => Math.floor(Date.now() / MINUTE_MS);
const noMinute = () => null;

/**
 * The current time, rounded to the minute, for marking "today" and "next class" in the browser.
 * The server (and the first hydration pass) gets null, so the HTML carries no stale marks and
 * nothing mismatches; the marks appear right after hydration and refresh every minute.
 */
export function useNowMinute(): Date | null {
  const minute = useSyncExternalStore(subscribe, minuteNow, noMinute);
  return minute === null ? null : new Date(minute * MINUTE_MS);
}
