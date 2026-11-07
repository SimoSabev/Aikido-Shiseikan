import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Reveals } from "./motion/Reveals";
import { RevealObserver } from "./motion/RevealObserver";
import { MobileActionBar } from "./MobileActionBar";
import { NoticeBanner } from "./NoticeBanner";
import { shellCopy } from "@/content/navigation";
import type { Locale } from "@/lib/site";

type Props = {
  locale: Locale;
  children: ReactNode;
};

/**
 * Every page (design v25): the skip link, the optional notice, the sticky header, the page, the
 * footer and the phone bar. Reveals drives the v25 `.rv`/`.rvl` reveals; RevealObserver still
 * serves the `[data-reveal]` blocks of the v3 pages until phase 3 has ported them.
 */
export function SiteShell({ locale, children }: Props) {
  return (
    <>
      <a className="skip" href="#main">
        {shellCopy[locale].skip}
      </a>
      <Reveals />
      <RevealObserver />
      <NoticeBanner locale={locale} />
      <Header locale={locale} />
      <main id="main" tabIndex={-1} style={{ outline: "none" }}>
        {children}
      </main>
      <Footer locale={locale} />
      <MobileActionBar locale={locale} />
    </>
  );
}
