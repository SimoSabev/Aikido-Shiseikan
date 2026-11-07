import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { contactsCopy, HALL_PHOTOS } from "@/content/contacts";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { Icon } from "../v25/Icon";
import { HallMap } from "./HallMap";
import { HallNow } from "./HallNow";
import { HallWeek } from "./HallWeek";

const SECOND_PHOTO = { "--hd": "140ms" } as CSSProperties;
const AFTER_ADDRESS = { "--hd": "90ms" } as CSSProperties;

/** "ул. „Петко Стайнов“ 3" and "ССБ „Успех“, ет. 4, Варна": the street on its own line, the floor kept with its number. */
export function addressLines(locale: Locale): [string, string] {
  const { street, city } = dojo.address[locale];
  const cut = street.indexOf(", ");
  const rest = `${street.slice(cut + 2)}, ${city}`.replace(/(ет\.|\d+(?:st|nd|rd|th)) /, "$1\u00a0");
  return [street.slice(0, cut), rest];
}

/**
 * The hall (`.hall`): the heading with what is on today, the hall in two photographs, the address
 * and the two ways to reach us, the week, and the map asleep until asked for. The `.hv` frames come
 * in through the site's one reveal observer (motion/Reveals.tsx); the photographs open from their frame.
 */
export function HallSection({ locale }: { locale: Locale }) {
  const c = contactsCopy[locale];
  const [street, rest] = addressLines(locale);

  return (
    <section className="sec bl hall" aria-labelledby="h-zala">
      <div className="h-head">
        <h2 id="h-zala">{c.hallTitle}</h2>
        <HallNow locale={locale} />
      </div>

      <div className="h-ph" data-rv-frame="">
        <figure className="h-p1 hv">
          <Image {...HALL_PHOTOS.hall} alt={c.photos.hall} sizes="(max-width: 760px) 100vw, 66vw" />
        </figure>
        <figure className="h-p2 hv" style={SECOND_PHOTO}>
          <Image {...HALL_PHOTOS.kids} alt={c.photos.kids} sizes="33vw" />
        </figure>
      </div>

      <dl className="h-cl hv">
        <div>
          <dt>{c.labels.address}</dt>
          <dd>
            <div className="h-adw">
              <p className="h-adr">
                {`${street},`}
                <br /> {rest}
              </p>
              <p className="h-fl" aria-hidden="true">
                <b>{c.floor.number}</b>
                {c.floor.word}
              </p>
            </div>
            <a className="ln" href="#h-map">
              {c.toMap}
              <Icon name="arrowDown" />
            </a>
          </dd>
        </div>
        <div>
          <dt>{c.labels.phone}</dt>
          <dd>
            <a className="h-act h-tel" href={dojo.phoneHref}>
              <Icon name="phone" />
              {dojo.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt>{c.labels.email}</dt>
          <dd>
            <a className="h-act" href={`mailto:${dojo.email}`}>
              <Icon name="mail" />
              <span>{dojo.email}</span>
            </a>
          </dd>
        </div>
      </dl>

      <div className="h-hrs hv" style={AFTER_ADDRESS}>
        <h3 id="h-hrs">{c.hoursTitle}</h3>
        <HallWeek locale={locale} labelledBy="h-hrs" />
        <p className="h-note">
          <span>{c.hourNote}</span>
          <Link className="ln" href={localePath(locale, "/програма")}>
            {c.fullSchedule}
            <Icon name="arrow" />
          </Link>
        </p>
      </div>

      <HallMap locale={locale} address={`${street}, ${rest}`} />
    </section>
  );
}
