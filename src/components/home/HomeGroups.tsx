import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { landingCopy } from "@/content/landing";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { Icon } from "../v25/Icon";

/** The group cards share four rows (photo, title, text, link) so every line sits level. */
const ROWS = { "--rows": 4 } as CSSProperties;
const SIZES = "(max-width: 760px) 100vw, (max-width: 1000px) 50vw, 400px";

/** Who trains: kids, adults and the mixed Sunday class, each with a real photograph and its colour mark. */
export function HomeGroups({ locale }: { locale: Locale }) {
  const c = landingCopy[locale];
  return (
    <section className="sec bl paper" aria-labelledby="h-grupi">
      <div className="sh">
        <h2 id="h-grupi">{c.groupsTitle}</h2>
      </div>
      <ul className="groups rvl" style={ROWS}>
        {c.groups.map((group) => (
          <li key={group.kind}>
            <div className="g-ph">
              <Image
                src={group.photo.src}
                width={group.photo.width}
                height={group.photo.height}
                alt={group.photo.alt}
                sizes={SIZES}
                style={{ objectPosition: group.photo.position }}
              />
            </div>
            <h3>
              <i className={group.kind === "adults" ? "mk" : `mk ${group.kind}`} aria-hidden="true" />
              {group.title}
            </h3>
            <p>{group.text}</p>
            <Link className="ln" href={`${localePath(locale, "/програма")}#grupi`}>
              {c.groupsLink}
              <span className="sr">{group.linkSr}</span>
              <Icon name="arrow" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
