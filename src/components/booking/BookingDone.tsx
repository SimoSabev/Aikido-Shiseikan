import { useId } from "react";
import type { Ref } from "react";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";
import { bookingCopy } from "./booking-copy";

type Props = {
  ref: Ref<HTMLDivElement>;
  locale: Locale;
  /** the number the visitor gave, as typed */
  phone: string;
  onAgain: () => void;
};

/** The thank-you after a request reached the dojo (concept 25 `.done`): the dojo's wave rolls in once. */
export function BookingDone({ ref, locale, phone, onAgain }: Props) {
  const c = bookingCopy[locale];
  const titleId = useId();
  return (
    <div ref={ref} className="done" tabIndex={-1} role="status" aria-labelledby={titleId}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a small decorative SVG mark, no optimisation needed */}
      <img className="done-w" src="/media/v25/brand/wave-mark-layers.svg" width={651} height={749} alt="" />
      <h2 id={titleId}>{c.okTitle(phone)}</h2>
      <p>{c.okText}</p>
      <p className="cn">
        {c.okCall}{" "}
        <a href={dojo.phoneHref} className="nowrap">
          {dojo.phone}
        </a>
      </p>
      <button type="button" className="btn btn-soft" onClick={onAgain}>
        {c.again}
      </button>
    </div>
  );
}
