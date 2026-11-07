import type { ReactNode } from "react";
import { fontVariables } from "./fonts";
import { FLAGS_SCRIPT } from "@/lib/flags-script";
import type { Locale } from "@/lib/site";
import { SiteShell } from "@/components/SiteShell";

/**
 * The document of both root layouts ((bg) and (en)): <html> in the page's language with the
 * fonts, the inline flags script before the first paint, and the site shell. The layouts keep
 * their own metadata exports.
 */
export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: FLAGS_SCRIPT }} />
      </head>
      <body className="mbody">
        <SiteShell locale={locale}>{children}</SiteShell>
      </body>
    </html>
  );
}
