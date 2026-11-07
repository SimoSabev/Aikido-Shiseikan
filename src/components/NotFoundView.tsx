import Link from "next/link";
import { pageHeads } from "@/content/heads";
import { notFoundCopy } from "@/content/news-pages";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { Go } from "./v25/Go";
import { Icon } from "./v25/Icon";
import { PageHead } from "./v25/PageHead";

/**
 * A kind, short 404 in the v25 page head: say what happened, then the ways on as ruled rows (home,
 * the schedule) and the one call to action with the phone.
 */
export function NotFoundView({ locale }: { locale: Locale }) {
  const d = t(locale);
  const ways = [
    { path: "/", label: d.notFound.home },
    { path: "/програма", label: d.cta.seeSchedule },
  ];
  return (
    <>
      <PageHead locale={locale} title={d.notFound.title} image={pageHeads.programa} crumbs={[{ label: d.notFound.title }]} lead={d.notFound.body} />
      <section className="sec bl nfw" aria-labelledby="h-ways">
        <h2 className="sr" id="h-ways">
          {notFoundCopy[locale].ways}
        </h2>
        <ul className="ways">
          {ways.map((way) => (
            <li key={way.path}>
              <Link href={localePath(locale, way.path)}>
                {way.label}
                <Icon name="arrow" />
              </Link>
            </li>
          ))}
        </ul>
        <Go locale={locale} />
      </section>
    </>
  );
}
