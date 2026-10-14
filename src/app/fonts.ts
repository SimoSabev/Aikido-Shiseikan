import { Source_Sans_3, Source_Serif_4 } from "next/font/google";

/** Text, headings, lead, captions, schedule times. Optical size follows the font size. */
export const sourceSerif = Source_Serif_4({
  subsets: ["latin", "cyrillic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-source-serif",
});

/**
 * Italic is a separate family so it is not preloaded: it only sets the harmony statement, the
 * plate captions and quotes, none of which is in the first screen. See globals.css (.italic).
 */
export const sourceSerifItalic = Source_Serif_4({
  subsets: ["latin", "cyrillic"],
  axes: ["opsz"],
  style: "italic",
  display: "swap",
  preload: false,
  variable: "--font-source-serif-italic",
});

/** UI: navigation, buttons, labels, form fields, dates, day names. */
export const sourceSans = Source_Sans_3({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-source-sans",
});
