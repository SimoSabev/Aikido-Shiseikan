import type { ReactNode } from "react";
import { MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import { ChapterSplit } from "./ChapterHead";
import { linkClass } from "./ui";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";
import { t } from "@/lib/i18n";

const copy = {
  bg: {
    title: "Как да ни намерите",
    address: "Адрес",
    phone: "Телефон",
    help: "Ако имате въпрос как да стигнете, обадете се.",
  },
  en: {
    title: "How to find us",
    address: "Address",
    phone: "Phone",
    help: "If you have a question about getting here, give us a call.",
  },
} as const;

type Props = {
  locale: Locale;
  /** Anything that belongs with the phone number, shown under the help line. */
  children?: ReactNode;
};

const row = "grid gap-1 border-b border-rule py-4 sm:grid-cols-[9rem_1fr] sm:gap-6";

/**
 * Only what the sources confirm: the address with hall and floor (src/lib/site.ts),
 * the map link and the phone. Nothing about the entrance, parking or transport is
 * printed because none of it is known.
 * OWNER-CONFIRM (Q18): entrance, how to find the hall inside the building, postal code.
 * OWNER-CONFIRM (Q19): parking. OWNER-CONFIRM (Q20): public transport and a landmark.
 * OWNER-CONFIRM (Q22): full name of "ССБ" and whether the map pin is the door.
 */
export function FindUs({ locale, children }: Props) {
  const c = copy[locale];
  const d = t(locale);
  const addr = dojo.address[locale];

  return (
    <section className="py-[var(--major)]" aria-labelledby="find-us">
      <div className="container-x">
        <ChapterSplit id="find-us" title={c.title}>
          <address className="not-italic">
            <dl className="border-t border-sumi">
              <div className={row}>
                <dt className="font-ui text-ink-soft">{c.address}</dt>
                <dd>
                  <span className="flex items-start gap-3 text-[1.1rem]">
                    <MapPin size={22} weight="light" aria-hidden className="mt-1 flex-none text-ink-soft" />
                    <span>
                      {addr.street}, {addr.city}
                    </span>
                  </span>
                  <a href={dojo.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${linkClass} pl-9`}>
                    {d.cta.directions}
                  </a>
                </dd>
              </div>
              <div className={row}>
                <dt className="font-ui text-ink-soft">{c.phone}</dt>
                <dd>
                  <a href={dojo.phoneHref} className={`${linkClass} gap-3 whitespace-nowrap text-[1.1rem]`}>
                    <Phone size={22} weight="light" aria-hidden className="flex-none" />
                    {dojo.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </address>
          <p className="mt-4 max-w-[52ch] text-ink-soft">{c.help}</p>
          {children}
        </ChapterSplit>
      </div>
    </section>
  );
}
