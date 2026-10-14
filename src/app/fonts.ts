import { Source_Sans_3, Source_Serif_4 } from "next/font/google";

/** Text, headings, lead, captions, schedule times. Optical size follows the font size. */
export const sourceSerif = Source_Serif_4({
  subsets: ["latin", "cyrillic"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
});

/** UI: navigation, buttons, labels, form fields, dates, day names. */
export const sourceSans = Source_Sans_3({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-ui",
});
