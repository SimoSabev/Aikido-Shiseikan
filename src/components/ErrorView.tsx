"use client";

import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";
import { Icon } from "./v25/Icon";
import { PageHead } from "./v25/PageHead";

type Props = {
  locale: Locale;
  /** Next's retry: fetch and render the failed page again */
  onRetry: () => void;
};

/**
 * A page that failed to render ((bg)/error.tsx, (en)/error.tsx), inside the site's own header and
 * footer: the short page head that says so, the retry button and the phone.
 */
export function ErrorView({ locale, onRetry }: Props) {
  const d = t(locale).error;
  return (
    <>
      <PageHead locale={locale} title={d.title} crumbs={[{ label: d.title }]} lead={d.body} />
      <section className="sec bl">
        <div className="go">
          <button className="btn btn-blue" type="button" onClick={onRetry}>
            {d.retry}
          </button>
          <a className="btn btn-soft" href={dojo.phoneHref}>
            <Icon name="phone" />
            {`${d.call} ${dojo.phone}`}
          </a>
        </div>
      </section>
    </>
  );
}
