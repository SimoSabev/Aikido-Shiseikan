import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";

/**
 * Google Maps embed, loaded as the page is scrolled near it (loading="lazy"), shown in black and
 * white on a mounted plate like the photographs (.map-frame in globals.css).
 * Google may set its own cookies and receives the visitor's IP: the privacy page says so.
 * A plain "open in Google Maps" link stays under the map.
 */
const copy = {
  bg: { title: "Картата на доджото в Google Maps", open: "Отвори в Google Maps" },
  en: { title: "Map of the dojo in Google Maps", open: "Open in Google Maps" },
} as const;

export function MapEmbed({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const src = `https://www.google.com/maps?q=${dojo.geo.lat},${dojo.geo.lng}&z=17&hl=${locale}&output=embed`;

  return (
    <div>
      <div className="plate map-frame">
        <div className="relative aspect-[4/3] bg-washi-2">
          <iframe title={c.title} src={src} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
        </div>
      </div>
      <a
        href={dojo.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 flex min-h-11 items-center font-ui font-semibold text-ai underline underline-offset-4 hover:text-ai-deep"
      >
        {c.open}
      </a>
    </div>
  );
}
