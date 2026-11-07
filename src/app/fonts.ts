import { Fira_Sans, Montserrat } from "next/font/google";

/**
 * Design v25 "Плоскости в движение" (owner, 2026-11-07): Fira Sans 400 and 600 for text and
 * interface, Montserrat 700 for headings. Both carry Cyrillic. The concept's --ft and --fd tokens
 * (src/app/v25/tokens.css) point at these variables. Only the text face is preloaded: the first
 * screen's largest paint is the photograph, and the headings swap in when Montserrat arrives.
 */
const fira = Fira_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-fira",
});

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["700"],
  display: "swap",
  preload: false,
  variable: "--font-montserrat",
});

export const fontVariables = `${fira.variable} ${montserrat.variable}`;
