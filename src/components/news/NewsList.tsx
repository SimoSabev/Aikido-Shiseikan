import Image from "next/image";
import Link from "next/link";
import { newsCopy } from "@/content/news-pages";
import { categoryLabel, coverPhoto, dateParts, excerptOf } from "@/lib/news-view";
import type { Post } from "@/lib/posts";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { Icon } from "../v25/Icon";
import { NewsRows } from "./NewsRows";

type Props = { locale: Locale; posts: readonly Post[] };

/** The latest post on a soft plane straight under the head: the day large on the left, the words from column four. */
function Featured({ locale, post }: { locale: Locale; post: Post }) {
  const c = newsCopy[locale];
  const date = dateParts(post.published, locale);
  const photo = coverPhoto(post);
  const lang = locale === "bg" ? undefined : "bg";
  return (
    <section className={photo ? "sec bl nf has-ph" : "sec bl nf"} aria-labelledby="h-feat">
      <div className="nf-in">
        {photo && (
          <figure className="nf-ph">
            <Image src={photo} alt={post.coverAlt ?? ""} width={1200} height={800} sizes="(max-width: 900px) 100vw, 600px" />
          </figure>
        )}
        <p className="nf-date">
          <time dateTime={post.published}>
            <span className="nf-d">{date.day}</span> <span className="nf-my">{date.monthYear}</span>
          </time>
        </p>
        <div className="nf-tx">
          <p className="nmeta">
            <span className="nlab">{c.latest}</span>
            <span className="ncat">{categoryLabel(post, locale)}</span>
          </p>
          <h2 id="h-feat" lang={lang}>
            <Link href={`/post/${post.slug}`} prefetch={false}>
              {post.title}
            </Link>
          </h2>
          <p className="nex" lang={lang}>
            {excerptOf(post)}
          </p>
          <span className="ln" aria-hidden="true">
            {c.read}
            <Icon name="arrow" />
          </span>
        </div>
      </div>
    </section>
  );
}

/** No posts: say so, and give the way on. */
function Empty({ locale }: { locale: Locale }) {
  const d = t(locale);
  return (
    <section className="sec bl nl">
      <p>{newsCopy[locale].empty}</p>
      <p className="nl-more">
        <Link className="ln" href={localePath(locale, "/програма")}>
          {d.cta.seeSchedule}
          <Icon name="arrow" />
        </Link>
      </p>
    </section>
  );
}

/** The news list (concept 25 novini.html): the latest post featured, the rest as rows. */
export function NewsList({ locale, posts }: Props) {
  const [first, ...rest] = posts;
  if (!first) return <Empty locale={locale} />;
  return (
    <>
      <Featured locale={locale} post={first} />
      {rest.length > 0 && (
        <section className="sec bl nl" aria-labelledby="h-more">
          <h2 className="nl-h" id="h-more">
            {newsCopy[locale].more}
          </h2>
          <NewsRows locale={locale} posts={rest} />
        </section>
      )}
    </>
  );
}
