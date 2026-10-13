import { Onest, Unbounded } from "next/font/google";

/** Display — wide, confident, excellent Cyrillic. Headlines only. */
export const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-unbounded",
  display: "swap",
});

/** Text & UI. */
export const onest = Onest({
  subsets: ["latin", "cyrillic"],
  variable: "--font-onest",
  display: "swap",
});
