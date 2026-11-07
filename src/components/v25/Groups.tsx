import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { LandingGroup } from "@/content/landing";
import { landingCopy } from "@/content/landing";
import type { Locale } from "@/lib/site";
import { Mark } from "./Mark";

const SIZES = "(max-width: 760px) calc(100vw - 40px), (max-width: 1000px) 50vw, 400px";
/** photo, title and text; each card adds its own rows after them */
const BASE_ROWS = 3;

type Props = {
  locale: Locale;
  /** the anchor the home page links to (/програма#grupi) */
  id?: string;
  /** how many rows each card adds under its text (times, link), so every line of the cards sits level */
  extraRows: number;
  /** what each card adds under its text */
  cardEnd: (group: LandingGroup) => ReactNode;
  /** under the cards, e.g. the sign-up unit */
  footer?: ReactNode;
};

/** Who trains: kids, adults and the mixed Sunday class (landingCopy.groups), each with a real photograph and its colour mark. */
export function GroupsSection({ locale, id, extraRows, cardEnd, footer }: Props) {
  const c = landingCopy[locale];
  const rows = { "--rows": BASE_ROWS + extraRows } as CSSProperties;
  return (
    <section className="sec bl paper" id={id} aria-labelledby="h-grupi">
      <div className="sh">
        <h2 id="h-grupi">{c.groupsTitle}</h2>
      </div>
      <ul className="groups rvl" style={rows}>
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
              <Mark kind={group.kind} />
              {group.title}
            </h3>
            <p>{group.text}</p>
            {cardEnd(group)}
          </li>
        ))}
      </ul>
      {footer}
    </section>
  );
}
