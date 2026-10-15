import { Golos_Text } from "next/font/google";

/**
 * One family for the whole site (redesign v3, docs/redesign-v3/DECISION.md): Golos Text by
 * ParaType, drawn for Cyrillic. Hierarchy comes from size and weight, never from a second face.
 */
export const golos = Golos_Text({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-golos",
});
