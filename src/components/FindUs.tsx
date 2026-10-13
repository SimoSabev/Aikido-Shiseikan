import type { ReactNode } from "react";
import { MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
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
  /** Smaller heading and tighter spacing for a block inside a longer page. */
  isCompact?: boolean;
  /** Anything that belongs with the phone number, shown under the help line. */
  children?: ReactNode;
};

/**
 * Only what the sources confirm: the address with hall and floor (src/lib/site.ts),
 * the map link and the phone. Nothing about the entrance, parking or transport is
 * printed because none of it is known.
 * OWNER-CONFIRM (Q18): entrance, how to find the hall inside the building, postal code.
 * OWNER-CONFIRM (Q19): parking. OWNER-CONFIRM (Q20): public transport and a landmark.
 * OWNER-CONFIRM (Q22): full name of "ССБ" and whether the map pin is the door.
 */
export function FindUs({ locale, isCompact = false, children }: Props) {
  const c = copy[locale];
  const d = t(locale);
  const addr = dojo.address[locale];

  return (
    <section className={isCompact ? "py-14 md:py-20" : "py-[var(--section)]"} aria-labelledby="find-us">
      <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-16">
        <h2 id="find-us" className={`${isCompact ? "text-h3" : "text-h2"} lg:col-span-4`}>
          {c.title}
        </h2>
        <div className="lg:col-span-8">
          <address className="not-italic">
            <dl className="border-t border-ink/25">
              <div className="grid gap-1 border-b border-ink/15 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="font-semibold text-ink-soft">{c.address}</dt>
                <dd>
                  <span className="flex items-start gap-3 text-[1.1rem] font-semibold">
                    <MapPin size={22} weight="regular" aria-hidden className="mt-1 flex-none text-ai" />
                    <span>
                      {addr.street}, {addr.city}
                    </span>
                  </span>
                  <a
                    href={dojo.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex min-h-11 items-center pl-9 font-semibold text-ai underline underline-offset-4"
                  >
                    {d.cta.directions}
                  </a>
                </dd>
              </div>
              <div className="grid gap-1 border-b border-ink/15 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="font-semibold text-ink-soft">{c.phone}</dt>
                <dd>
                  <a
                    href={dojo.phoneHref}
                    className="inline-flex min-h-11 items-center gap-3 whitespace-nowrap text-[1.1rem] font-semibold text-ai underline-offset-4 hover:underline"
                  >
                    <Phone size={22} weight="regular" aria-hidden className="flex-none" />
                    {dojo.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </address>
          <p className="mt-4 max-w-[52ch] text-ink-soft">{c.help}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
