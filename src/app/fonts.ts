import { Fira_Sans, Montserrat } from "next/font/google";

/**
 * Design v25 "Плоскости в движение" (owner, 2026-11-07): Fira Sans for text and interface,
 * Montserrat 700 for headings. Both carry Cyrillic. The concept's --ft and --fd tokens
 * (src/app/v25/tokens.css) point at these variables.
 */
export const fira = Fira_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-fira",
});

export const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["700"],
  display: "swap",
  variable: "--font-montserrat",
});

export const fontVariables = `${fira.variable} ${montserrat.variable}`;
