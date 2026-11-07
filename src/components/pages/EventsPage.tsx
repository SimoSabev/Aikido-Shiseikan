import Image from "next/image";
import Link from "next/link";
import { pageHeads } from "@/content/heads";
import { eventsCopy } from "@/content/news-pages";
import { photos } from "@/content/photos";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { Go } from "../v25/Go";
import { Icon } from "../v25/Icon";
import { PageHead } from "../v25/PageHead";

const PHOTO = photos["adults-practice-3"];
const PHOTO_POSITION = { objectPosition: "45% 60%" };

/**
 * Wix Events pages (/event-list, /events-page): the app never held an event, so the page says so
 * and points to where courses and seminars are announced. No Event JSON-LD (no future dated event).
 */
export function EventsPage({ locale }: { locale: Locale }) {
  const c = eventsCopy[locale];
  const ways = [
    { path: "/webinar-registration", label: c.seminars },
    { path: "/новини", label: c.news },
  ];
  return (
    <>
      <PageHead locale={locale} title={c.title} image={pageHeads.novini} crumbs={[{ label: c.title }]} lead={c.lead} />
      <section className="sec bl split" aria-labelledby="h-ev">
        <figure className="ph">
          <Image src={PHOTO.src} width={PHOTO.width} height={PHOTO.height} alt={c.photoAlt} sizes="(max-width: 900px) 100vw, 600px" style={PHOTO_POSITION} />
        </figure>
        <div className="tx">
          <h2 id="h-ev">{c.where}</h2>
          <ul className="ways rvl">
            {ways.map((way) => (
              <li key={way.path}>
                <Link href={localePath(locale, way.path)}>
                  {way.label}
                  <Icon name="arrow" />
                </Link>
              </li>
            ))}
          </ul>
          <p>
            {c.callLead} <a href={dojo.phoneHref}>{dojo.phone}</a>
          </p>
          <Go locale={locale} />
        </div>
      </section>
    </>
  );
}
