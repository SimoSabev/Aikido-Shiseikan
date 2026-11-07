import Link from "next/link";
import { pageHeads } from "@/content/heads";
import { membersCopy } from "@/content/members";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { Go } from "../v25/Go";
import { Icon } from "../v25/Icon";
import { PageHead } from "../v25/PageHead";

/**
 * /членове (design v25): the page head says there is no sign-in here; one calm section gives the
 * phone and the email, the two open pages, and the free class.
 */
export function MembersPage({ locale }: { locale: Locale }) {
  const c = membersCopy[locale];
  return (
    <>
      <PageHead locale={locale} title={c.title} image={pageHeads.kontakti} crumbs={[{ label: c.crumb }]} lead={c.lead} />
      <section className="sec bl mem" aria-labelledby="h-mem">
        <div className="tx rvl">
          <h2 id="h-mem">{c.contact}</h2>
          <dl className="cl">
            <div>
              <dt>{c.phone}</dt>
              <dd>
                <a href={dojo.phoneHref}>{dojo.phone}</a>
              </dd>
            </div>
            <div>
              <dt>{c.email}</dt>
              <dd>
                <a href={`mailto:${dojo.email}`}>{dojo.email}</a>
              </dd>
            </div>
          </dl>
          <p className="mem-ln">
            <Link className="ln" href={localePath(locale, "/програма")}>
              {c.schedule}
              <Icon name="arrow" />
            </Link>
            <Link className="ln" href={localePath(locale, "/новини")}>
              {c.news}
              <Icon name="arrow" />
            </Link>
          </p>
          <Go locale={locale} />
        </div>
      </section>
    </>
  );
}
