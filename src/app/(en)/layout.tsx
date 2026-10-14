import type { Metadata, Viewport } from "next";
import "../globals.css";
import { sourceSans, sourceSerif, sourceSerifItalic } from "../fonts";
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
  themeColor: "#f3eee3",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export default function EnRootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sourceSerif.variable} ${sourceSerifItalic.variable} ${sourceSans.variable}`}>
      <body>
        <SiteShell locale="en">{children}</SiteShell>
      </body>
    </html>
  );
}
