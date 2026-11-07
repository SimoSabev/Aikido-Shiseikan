"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { contactsCopy } from "@/content/contacts";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";
import { Icon } from "../v25/Icon";

type MapState = "asleep" | "loading" | "on" | "ready";

/** Half the width and height of the map window, in degrees around the pin. */
const SPAN = { lng: 0.003, lat: 0.0013 };
/** The still plate fades out first; then it leaves the accessibility tree too. */
const FADE_MS = 450;

// OWNER-CONFIRM: exact entrance. The pin is dojo.geo, the marker of the Wix site.
const { lat, lng } = dojo.geo;
const MAP_SRC =
  "https://www.openstreetmap.org/export/embed.html?bbox=" +
  [lng - SPAN.lng, lat - SPAN.lat, lng + SPAN.lng, lat + SPAN.lat].map((n) => n.toFixed(6)).join("%2C") +
  `&layer=mapnik&marker=${lat}%2C${lng}`;

const noSubscribe = () => () => {};

/**
 * The map, asleep until asked for: a still plate with the pin and the address, and a button that
 * makes the OpenStreetMap embed (sandboxed). Nothing is requested from anyone before the click.
 * Focus stays on the button (aria-disabled, never disabled, so it is not dropped); a live line
 * says when the map is there, and the next Tab enters it. Without JavaScript the button stays
 * hidden and the Google Maps link below still works.
 */
export function HallMap({ locale, address }: { locale: Locale; address: string }) {
  const c = contactsCopy[locale];
  const hasJs = useSyncExternalStore(noSubscribe, () => true, () => false);
  const [state, setState] = useState<MapState>("asleep");

  useEffect(() => {
    if (state !== "on") return;
    const id = window.setTimeout(() => setState("ready"), FADE_MS);
    return () => window.clearTimeout(id);
  }, [state]);

  const isAsleep = state === "asleep";
  const isShown = state === "on" || state === "ready";
  const wake = () => isAsleep && setState("loading");
  // Once the map is in, the button says so in its own words, so it never shares the frame's name.
  const buttonLabel = isAsleep ? c.map.show : isShown ? c.map.loaded : c.map.loading;
  const boxClass = ["h-mapc", isShown ? "on" : "", state === "ready" ? "ready" : ""].filter(Boolean).join(" ");

  return (
    <div className="h-map hv" id="h-map">
      <div className={boxClass}>
        <div className="h-ph0">
          <Icon name="pin" className="h-pin" />
          <p className="h-mapa">{address}</p>
          <button className="btn btn-soft h-show" type="button" hidden={!hasJs} aria-disabled={!isAsleep || undefined} onClick={wake}>
            {buttonLabel}
          </button>
          <p className="h-mapn" hidden={!hasJs}>
            {c.map.note}
          </p>
        </div>
        {state !== "asleep" && (
          <iframe
            title={c.map.frameTitle}
            src={MAP_SRC}
            referrerPolicy="no-referrer"
            sandbox="allow-scripts allow-same-origin allow-popups"
            loading="lazy"
            onLoad={() => setState("on")}
          />
        )}
      </div>
      <p className="sr" aria-live="polite">
        {isShown ? c.map.frameTitle : ""}
      </p>
      <a className="ln h-gm" href={dojo.mapsUrl} target="_blank" rel="noopener noreferrer">
        {c.map.google}
        <Icon name="arrow" />
        <span className="sr">{c.newWindow}</span>
      </a>
    </div>
  );
}
