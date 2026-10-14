import type { Metadata, Viewport } from "next";
import { Golos_Text, Literata, Onest, Unbounded } from "next/font/google";
import "../globals.css";
import "./lab.css";

/**
 * Design lab for redesign v3 (P2): three directions side by side at /lab/a, /lab/b, /lab/c.
 * Production builds render nothing here (the page calls notFound() unless LAB=1); never indexed,
 * never in the sitemap. Delete this route group once the direction is built.
 */
const literata = Literata({ subsets: ["latin", "cyrillic"], axes: ["opsz"], display: "swap", variable: "--f-literata" });
const onest = Onest({ subsets: ["latin", "cyrillic"], display: "swap", variable: "--f-onest" });
const unbounded = Unbounded({ subsets: ["latin", "cyrillic"], weight: ["300", "400"], display: "swap", variable: "--f-unbounded" });
const golos = Golos_Text({ subsets: ["latin", "cyrillic"], weight: ["400", "500", "600"], display: "swap", variable: "--f-golos" });

export const metadata: Metadata = { robots: { index: false, follow: false } };
export const viewport: Viewport = { width: "device-width", initialScale: 1, colorScheme: "light", viewportFit: "cover" };

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bg" className={`${literata.variable} ${onest.variable} ${unbounded.variable} ${golos.variable}`}>
      <body>{children}</body>
    </html>
  );
}
