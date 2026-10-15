import { NextClasses } from "@/components/schedule/NextClasses";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";

/**
 * Desktop only, right under the photograph: the next class for children, for adults and the mixed
 * Sunday class, side by side, each one tap from the form. Phones see the same rows inside the hero.
 */
export function NextStrip({ locale }: { locale: Locale }) {
  const c = homeContent[locale].hero;
  return (
    <section aria-labelledby="next-classes" className="hidden border-b border-rule py-8 lg:block">
      <div className="container-x grid grid-cols-12 items-center gap-x-10">
        <h2 id="next-classes" className="col-span-3 text-h3">
          {c.slotsLabel}
        </h2>
        <NextClasses locale={locale} className="col-span-9 [&_.nx-list]:grid-cols-3" />
      </div>
    </section>
  );
}
