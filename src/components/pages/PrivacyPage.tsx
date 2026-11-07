import { Fragment } from "react";
import { PageHead } from "@/components/v25/PageHead";
import { privacyCopy } from "@/content/free-training";
import type { Locale } from "@/lib/site";

type Props = { locale: Locale };

/**
 * NEW page: Wix linked /privacy-policy but served a 404. Required (GDPR) because the free-class form
 * collects a name, a phone number and an age. The text (src/content/free-training.ts) names the
 * processors (Resend for the mail, Vercel for hosting and logs) and the OpenStreetMap map on
 * /контакти, which loads only on a click; visitors get no cookies. A plain reading page: the page
 * head, then the policy in one text column.
 */
export function PrivacyPage({ locale }: Props) {
  const c = privacyCopy(locale);
  return (
    <>
      <PageHead locale={locale} title={c.title} crumbs={[{ label: c.crumb }]} lead={c.updated} />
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
