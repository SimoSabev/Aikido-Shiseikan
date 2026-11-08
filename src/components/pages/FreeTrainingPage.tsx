import type { CSSProperties } from "react";
import { BookingForm } from "@/components/booking/BookingForm";
import { addressLines } from "@/components/contacts/HallSection";
import { Icon } from "@/components/v25/Icon";
import { PageHead } from "@/components/v25/PageHead";
import { faq } from "@/content/faq";
import { freeTrainingCopy } from "@/content/free-training";
import { pageHeads } from "@/content/heads";
import { landingCopy } from "@/content/landing";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";

type Props = { locale: Locale };

/** the address sits a step below the instructor line (spacing only; the aside styles live in booking.css) */
const ADDRESS_GAP: CSSProperties = { marginTop: "var(--s2)" };

/**
 * Безплатна тренировка (concept 25 zapis.html): the head on the hall photograph with the phone
 * and the kit, then the form on the soft blue with the call, the address and the four steps beside it, then
 * the questions (the same ones the FAQPage JSON-LD carries).
 */
export function FreeTrainingPage({ locale }: Props) {
  const c = freeTrainingCopy[locale];
  const landing = landingCopy[locale];
  const [street, rest] = addressLines(locale);
  const facts = (
    <>
      <li>
        <Icon name="phone" />
        <span>
          {c.orCall} <a href={dojo.phoneHref}>{dojo.phone}</a>
        </span>
      </li>
      <li>
        <Icon name="shirt" />
        <span>{landing.hero.kit}</span>
      </li>
    </>
  );

  return (
    <>
      <PageHead locale={locale} title={c.title} image={pageHeads.zapis} crumbs={[{ label: c.crumb }]} lead={c.lead} facts={facts} next="var(--tint2)" />

      <section className="sec bl bk" id="forma" aria-label={c.formLabel}>
        <div className="fwrap">
          <BookingForm locale={locale} />
        </div>
        <aside className="aside" aria-labelledby="h-call">
          <h2 id="h-call">{c.asideTitle}</h2>
          <a className="tel" href={dojo.phoneHref}>
            {dojo.phone}
          </a>
          <p>{c.asideWho(dojo.headInstructor[locale])}</p>
          <p style={ADDRESS_GAP}>
            {street}
            <br />
            {rest}
          </p>
          <h2 className="mini-h">{c.stepsTitle}</h2>
          <ol className="mini">
            {landing.steps.map((s) => (
              <li key={s.title}>{s.title}</li>
            ))}
          </ol>
        </aside>
      </section>

      <section className="sec bl faq" aria-labelledby="h-faq">
        <h2 id="h-faq">{c.faqTitle}</h2>
        <div className="qs">
          {faq[locale].map((item, i) => (
            <details key={item.id} open={i === 0}>
              <summary>
                {item.q}
                <span className="pm" aria-hidden="true" />
              </summary>
              <div className="ans">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
