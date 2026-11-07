"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { MissingPage } from "@/components/v25/missing-page";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/site";

type Props = {
  /** the extra classes on <html>: the font variables */
  className: string;
  /** the inline flags script (src/lib/flags-script.ts) */
  flags: string;
  /** the whole page in each language; the path picks one */
  pages: Record<Locale, ReactNode>;
};

/** A path under /en is the English site; every other path is Bulgarian. */
function localeOf(pathname: string | null): Locale {
  return pathname === "/en" || pathname?.startsWith("/en/") ? "en" : "bg";
}

/**
 * The 404 document (src/app/global-not-found.tsx): <html> in the language of the missing path,
 * its own <title>, and the page in that language. The path is known on the server too, so the
 * HTML is whole without JavaScript.
 */
export function NotFoundDocument({ className, flags, pages }: Props) {
  const locale = localeOf(usePathname());
  return (
    <html lang={locale} className={className} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: flags }} />
        <title>{t(locale).notFound.documentTitle}</title>
      </head>
      <body className="mbody">
        <MissingPage value>{pages[locale]}</MissingPage>
      </body>
    </html>
  );
}
