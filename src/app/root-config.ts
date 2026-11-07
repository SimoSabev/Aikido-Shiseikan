import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/lib/site";

/** Shared by both root layouts, which export them as their own `metadata` and `viewport`. */
export const ROOT_METADATA: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Aikidoshiseikan",
  formatDetection: { telephone: true },
  // Carried over from the Wix site so Search Console / Bing ownership stays verified.
  verification: {
    google: "treA0s7VA9gxf_Zp9AiUMXEBwqDRPppECOTRIQd8k7U",
    other: { "msvalidate.01": "869261A21918F79FF54E4185D3207352" },
  },
};

export const ROOT_VIEWPORT: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};
