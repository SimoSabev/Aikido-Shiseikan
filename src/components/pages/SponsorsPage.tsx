import Image from "next/image";
import Link from "next/link";
import { pageHeads } from "@/content/heads";
import { SUMMER_POST, sponsorsCopy } from "@/content/news-pages";
import { partners } from "@/content/partners";
import type { Locale } from "@/lib/site";
import { Icon } from "../v25/Icon";
import { PageHead } from "../v25/PageHead";

/**
 * /спонсори: the partners' logos in colour (they are their marks), all at one height on tiles of one size, each a link
 * to the partner in a new window, then the line about the 2026 summer seminar and its post.
 */
export function SponsorsPage({ locale }: { locale: Locale }) {
  const c = sponsorsCopy[locale];
  return (
    <>
      <PageHead locale={locale} title={c.title} image={pageHeads.novini} crumbs={[{ label: c.title }]} lead={c.lead} />
      <section className="sec bl spn" aria-labelledby="h-spn">
        <h2 className="sr" id="h-spn">
          {c.list}
        </h2>
        <ul className="spl rvl">
          {partners.map((p) => (
            <li key={p.logo}>
              <a href={p.href} target="_blank" rel="noopener noreferrer sponsored">
                <Image src={`/media/partners/${p.logo}.png`} width={p.width} height={p.height} alt={`${c.logoOf} ${p.name}`} sizes="(max-width: 760px) 150px, 270px" />
                <span className="sr">{c.newWindow}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="spn-tx">
          <p>{c.seminarLead}</p>
          <p>
            <Link className="ln" href={SUMMER_POST} prefetch={false}>
              {c.seminarLink}
              <Icon name="arrow" />
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
