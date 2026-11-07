import Link from "next/link";
import { shellCopy } from "@/content/navigation";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { Icon } from "./Icon";

type Props = {
  locale: Locale;
  /** extra classes on the .go box, e.g. "hf go" inside a page head */
  className?: string;
  /** a different sign-up target, e.g. "/free-training?slot=2-19:00" (locale-free) */
  path?: string;
};

/**
 * The one call to action, the same at every decision point: the button, and beside it the offer
 * and the phone. On a blue plane (.on-blue) it turns white by CSS.
 */
export function Go({ locale, className, path = "/free-training" }: Props) {
  const c = shellCopy[locale];
  return (
    <div className={className ? `go ${className}` : "go"}>
      <Link className="btn btn-blue" href={localePath(locale, path)}>
        {t(locale).cta.freeClass}
      </Link>
      <p className="go-t">
        <b>{c.freeOffer}</b>
        <a href={dojo.phoneHref}>
          <Icon name="phone" />
          {dojo.phone}
        </a>
      </p>
    </div>
  );
}
