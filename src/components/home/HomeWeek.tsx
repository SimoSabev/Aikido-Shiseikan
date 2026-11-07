import Link from "next/link";
import { landingCopy } from "@/content/landing";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { Icon } from "../v25/Icon";
import { Week } from "../v25/Week";

/** The week at a glance: the five class days, each class one tap from the form with it chosen. */
export function HomeWeek({ locale }: { locale: Locale }) {
  const c = landingCopy[locale].week;
  return (
    <section className="sec bl" aria-labelledby="h-week">
      <div className="sh">
        <h2 id="h-week">{c.title}</h2>
        <div className="side rv">
          <p className="muted">{c.note}</p>
          <Link className="ln" href={localePath(locale, "/програма")}>
            {c.link}
            <Icon name="arrow" />
          </Link>
        </div>
      </div>
      <Week locale={locale} isCompact />
    </section>
  );
}
