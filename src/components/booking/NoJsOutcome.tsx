import Link from "next/link";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { bookingCopy } from "./booking-copy";
import { ERROR_KINDS, outcomeFragment } from "./lead-outcome";

type Props = { locale: Locale };

/**
 * The outcome of a post made without the script. The page is static, so the server's answer is
 * only the address: /free-training?sent=1#sent or ?error=<kind>#error-<kind>. These blocks are
 * always in the HTML, hidden, and `:target` shows the one named (p-booking.css). With the script,
 * `html.js` hides them before the first paint and BookingForm drops them once it has hydrated,
 * so the query-driven thank-you and alert are the only ones seen and announced.
 */
export function NoJsDone({ locale }: Props) {
  const c = bookingCopy[locale];
  return (
    <div id={outcomeFragment("sent")} className="done nj" tabIndex={-1} role="status" aria-labelledby={`${outcomeFragment("sent")}-h`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a small decorative SVG mark, no optimisation needed */}
      <img className="done-w" src="/media/v25/brand/wave-mark-layers.svg" width={651} height={749} alt="" />
      <h2 id={`${outcomeFragment("sent")}-h`}>{c.okTitle("")}</h2>
      <p>{c.okText}</p>
      <p className="cn">
        {c.okCall}{" "}
        <a href={dojo.phoneHref} className="nowrap">
          {dojo.phone}
        </a>
      </p>
      <Link className="btn btn-soft" href={`${localePath(locale, "/free-training")}#forma`}>
        {c.again}
      </Link>
    </div>
  );
}

/**
 * The three alerts, the first thing in the form, so the message is read before the fields. The
 * address names one (#error-<kind>), so the browser moves to it; no role="alert" reads it twice.
 */
export function NoJsAlerts({ locale }: Props) {
  const c = bookingCopy[locale];
  return ERROR_KINDS.map((kind) => (
    <p key={kind} id={outcomeFragment(kind)} tabIndex={-1} className="falert nj">
      {c.errors[kind]}{" "}
      <a href={dojo.phoneHref} className="nowrap">
        {dojo.phone}
      </a>
    </p>
  ));
}
