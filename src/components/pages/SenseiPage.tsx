import Image from "next/image";
import { pageHeads } from "@/content/heads";
import type { Credential } from "@/content/sensei";
import { SENSEI_PHOTOS, senseiCopy } from "@/content/sensei";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";
import { Go } from "../v25/Go";
import { Icon } from "../v25/Icon";
import { PageHead } from "../v25/PageHead";

/** The globe of the third head fact (the concept's own line icon; Icon has no globe yet). */
function GlobeIcon() {
  return (
    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.2-3.6-8.5s1.2-6.2 3.6-8.5z" />
    </svg>
  );
}

function Credentials({ items }: { items: readonly Credential[] }) {
  return (
    <dl className="cred">
      {items.map((item) => (
        <div key={item.term}>
          <dt>{item.term}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * /сенсей (concept 25 sensei.html): the head over flowing water, Sensei Todor Getov with his
 * credentials, the Aikido World Alliance, and aikido without competition with the words of the hall.
 */
export function SenseiPage({ locale }: { locale: Locale }) {
  const c = senseiCopy[locale];
  const facts = (
    <>
      <li>
        <Icon name="medal" />
        <span>{c.facts.rank}</span>
      </li>
      <li>
        <Icon name="clock" />
        <span>{c.facts.since}</span>
      </li>
      <li>
        <GlobeIcon />
        <span>{c.facts.awa}</span>
      </li>
    </>
  );

  return (
    <>
      <PageHead locale={locale} title={c.title} image={pageHeads.sensei} crumbs={[{ label: c.title }]} lead={c.lead} facts={facts} hasFlowingWater />

      <section className="sec bl split tch" aria-labelledby="h-sensei">
        <figure className="ph">
          <Image
            src={SENSEI_PHOTOS.sensei.src}
            width={SENSEI_PHOTOS.sensei.width}
            height={SENSEI_PHOTOS.sensei.height}
            alt={c.sensei.photoAlt}
            sizes="(max-width: 900px) 100vw, 620px"
            style={{ objectPosition: SENSEI_PHOTOS.sensei.position }}
          />
        </figure>
        <div className="tx rvl">
          <h2 id="h-sensei">{c.sensei.title}</h2>
          <Credentials items={c.sensei.credentials} />
          <blockquote className="quote">
            <p>{c.sensei.quote}</p>
          </blockquote>
          <p>
            {`${c.sensei.phoneBefore} `}
            <a href={dojo.phoneHref}>{dojo.phone}</a>.
          </p>
        </div>
      </section>

      <section className="sec bl split awa" aria-labelledby="h-awa">
        <figure className="ph">
          <Image {...SENSEI_PHOTOS.sato} alt={c.awa.photoAlt} sizes="380px" />
        </figure>
        <div className="tx rvl">
          <h2 id="h-awa">{c.awa.title}</h2>
          <p>{c.awa.member}</p>
          <Credentials items={c.awa.credentials} />
          <p>{c.awa.seminar}</p>
        </div>
      </section>

      <section className="sec bl paper" aria-labelledby="h-ajk">
        <div className="sh">
          <h2 id="h-ajk">{c.art.title}</h2>
        </div>
        <blockquote className="bigq rv">
          <p>{c.art.quote}</p>
        </blockquote>
        <div className="cols2 rvl">
          {c.art.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <div className="gls">
          <h3>{c.art.glossaryTitle}</h3>
          <dl className="rvl">
            {c.art.glossary.map((item) => (
              <div key={item.word}>
                <dt>{item.word}</dt>
                <dd>{item.meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="end rv">
          <Go locale={locale} />
        </div>
      </section>
    </>
  );
}
