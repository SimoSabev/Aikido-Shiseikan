import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { MotionProvider } from "./motion/Reveal";
import { MobileActionBar } from "./MobileActionBar";
import { NoticeBanner } from "./NoticeBanner";
import type { Locale } from "@/lib/site";
import { t } from "@/lib/i18n";

type Props = {
  locale: Locale;
  children: ReactNode;
};

export function SiteShell({ locale, children }: Props) {
  const d = t(locale);
  return (
    <MotionProvider>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-[var(--radius-m)] bg-ink px-5 py-3 text-sm font-semibold text-white transition-transform focus:translate-y-0"
      >
        {d.skip}
      </a>
      <NoticeBanner locale={locale} />
      <Header locale={locale} />
      <main id="main" tabIndex={-1} className="pt-[var(--notice-h,0px)] outline-none">
        {children}
      </main>
      <Footer locale={locale} />

      <MobileActionBar locale={locale} />
    </MotionProvider>
  );
}
