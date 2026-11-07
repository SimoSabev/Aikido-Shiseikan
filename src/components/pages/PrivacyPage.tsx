import { Fragment } from "react";
import { PageHead } from "@/components/v25/PageHead";
import { privacyCopy } from "@/content/free-training";
import { pageHeads } from "@/content/heads";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";

type Props = { locale: Locale };

/**
 * NEW page: Wix linked /privacy-policy but served a 404. Required (GDPR) because the form collects
 * names, phone numbers and ages. The site itself sets no cookies; the Google Maps embed is
 * disclosed. A plain reading page: the free-class head, then the policy in one text column.
 */
export function PrivacyPage({ locale }: Props) {
  const c = privacyCopy(locale, dojo);
  return (
    <>
      <PageHead locale={locale} title={c.title} image={pageHeads.zapis} crumbs={[{ label: c.crumb }]} lead={c.updated} />
      <section className="sec bl priv" aria-label={c.title}>
        <div className="ptx">
          {c.sections.map(([h, p]) => (
            <Fragment key={h}>
              <h2>{h}</h2>
              <p>{p}</p>
            </Fragment>
          ))}
        </div>
      </section>
    </>
  );
}
