"use client";

import { useState } from "react";
import { MapPin } from "@phosphor-icons/react/dist/ssr";
import { buttonClass } from "./ui";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";

/**
 * Google Maps loads only after a tap: the embed sets Google cookies and sends the
 * visitor's IP to Google, so the tap is the consent (see the privacy page).
 * A plain "open in Google Maps" link is always there.
 */
const copy = {
  bg: {
    title: "Картата на доджото в Google Maps",
    note: "Картата се зарежда от Google. Google получава вашия IP адрес и може да запише бисквитки.",
    show: "Покажи картата",
    open: "Отвори в Google Maps",
  },
  en: {
    title: "Map of the dojo in Google Maps",
    note: "The map loads from Google. Google receives your IP address and may set cookies.",
    show: "Show the map",
    open: "Open in Google Maps",
  },
} as const;

export function MapEmbed({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const [isLoaded, setIsLoaded] = useState(false);
  const src = `https://www.google.com/maps?q=${dojo.geo.lat},${dojo.geo.lng}&z=17&hl=${locale}&output=embed`;

  return (
    <div className="overflow-hidden rounded-[var(--radius-m)] bg-white ring-1 ring-ink/12">
      <div className="relative aspect-[4/3]">
        {isLoaded ? (
          <iframe title={c.title} src={src} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-start justify-center gap-3 bg-washi p-5">
            <MapPin size={28} weight="regular" className="text-ai" aria-hidden />
            <p className="max-w-[32ch] text-sm leading-snug text-ink-soft">{c.note}</p>
            <button type="button" onClick={() => setIsLoaded(true)} className={buttonClass("ghost", "", "sm")}>
              {c.show}
            </button>
          </div>
        )}
      </div>
      <a
        href={dojo.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-11 items-center px-4 text-sm font-semibold text-ai underline-offset-4 hover:underline"
      >
        {c.open}
      </a>
    </div>
  );
}
