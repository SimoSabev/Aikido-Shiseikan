import type { Metadata, Viewport } from "next";
import "../globals.css";
import { fontVariables } from "../fonts";
import { FLAGS_SCRIPT } from "@/lib/flags-script";
import { SiteShell } from "@/components/SiteShell";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Aikidoshiseikan",
  formatDetection: { telephone: true },
  // Carried over from the Wix site so Search Console / Bing ownership stays verified.
  verification: {
    google: "treA0s7VA9gxf_Zp9AiUMXEBwqDRPppECOTRIQd8k7U",
    other: { "msvalidate.01": "869261A21918F79FF54E4185D3207352" },
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export default function BgRootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bg" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: FLAGS_SCRIPT }} />
      </head>
      <body className="mbody">
        <SiteShell locale="bg">{children}</SiteShell>
      </body>
    </html>
  );
}
