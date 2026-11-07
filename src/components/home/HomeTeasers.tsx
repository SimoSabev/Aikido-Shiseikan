import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { landingCopy } from "@/content/landing";
import { dateParts } from "@/lib/news-view";
import { getPosts } from "@/lib/posts";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { Icon } from "../v25/Icon";

const FLUSH_TOP = { paddingTop: 0 } as CSSProperties;

/** The newest real post as one line: its date and its title (posts are Bulgarian only). */
function newestPost(locale: Locale): ReactNode {
  const post = getPosts()[0];
  if (!post) return null;
  return (
    <>
      {`${dateParts(post.published, locale).full}: `}
      <span lang={locale === "bg" ? undefined : "bg"}>{post.title}</span>
    </>
  );
}

/** Three teasers to the other pages under one hairline each; the whole column is the link. */
export function HomeTeasers({ locale }: { locale: Locale }) {
  const c = landingCopy[locale];
  return (
    <section className="sec bl" aria-labelledby="h-more" style={FLUSH_TOP}>
      <h2 className="sr" id="h-more">
        {c.moreTitle}
      </h2>
      <ul className="teasers rvl">
        {c.teasers.map((teaser) => (
          <li key={teaser.path}>
            <h3>
              <Link href={localePath(locale, teaser.path)}>{teaser.title}</Link>
            </h3>
            <p>{teaser.text ?? newestPost(locale)}</p>
            <span className="ln" aria-hidden="true">
              {teaser.link}
              <Icon name="arrow" />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
