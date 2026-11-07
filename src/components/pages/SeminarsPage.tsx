import Image from "next/image";
import Link from "next/link";
import { pageHeads } from "@/content/heads";
import { SUMMER_POST, seminarsCopy } from "@/content/news-pages";
import { photos } from "@/content/photos";
import { NewsRows } from "@/components/news/NewsRows";
import { getPosts } from "@/lib/posts";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { Icon } from "../v25/Icon";
import { PageHead } from "../v25/PageHead";

const PHOTO = photos["seminar-group-1"];
const PHOTO_POSITION = { objectPosition: "50% 55%" };
const SEMINAR_WORDS = /семинар|лагер/i;

/**
 * /webinar-registration: the annual summer seminar beside the group photograph, then the seminar
 * and camp posts as news rows (each with its own date; no event date is invented). No Event
 * JSON-LD: the June 2026 camp is past and no future dated event exists.
 */
export function SeminarsPage({ locale }: { locale: Locale }) {
  const c = seminarsCopy[locale];
  const seminarPosts = getPosts().filter((p) => p.categories.includes("seminari") || SEMINAR_WORDS.test(`${p.title} ${p.excerpt}`));

  return (
    <>
      <PageHead locale={locale} title={c.title} image={pageHeads.novini} crumbs={[{ label: c.title }]} lead={c.lead} />
      <section className="sec bl split" aria-labelledby="h-summer">
        <figure className="ph">
          <Image src={PHOTO.src} width={PHOTO.width} height={PHOTO.height} alt={c.groupAlt} sizes="(max-width: 900px) 100vw, 600px" style={PHOTO_POSITION} />
        </figure>
        <div className="tx">
          <h2 id="h-summer">{c.featured}</h2>
          <p>{c.featuredText}</p>
          <p>
            <Link className="ln" href={SUMMER_POST} prefetch={false}>
              {c.read}
              <Icon name="arrow" />
            </Link>
          </p>
        </div>
      </section>
      <section className="sec bl nl" aria-labelledby="h-seminar-list">
        <h2 className="nl-h" id="h-seminar-list">
          {c.more}
        </h2>
        <NewsRows locale={locale} posts={seminarPosts} isDateLabelled />
        <p className="nl-more">
          <Link className="ln" href={localePath(locale, "/новини")}>
            {c.allNews}
            <Icon name="arrow" />
          </Link>
        </p>
      </section>
    </>
  );
}
