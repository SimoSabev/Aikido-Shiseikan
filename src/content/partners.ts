import "server-only";
import { publicImageSize } from "@/lib/image-size";
import data from "./data/partners.json";

/**
 * The dojo's partners, edited in the admin (/keystatic, "Спонсори"), which writes
 * src/content/data/partners.json; each logo lives at public/media/partners/partners/<file name>/logo.png,
 * the folder the admin names after the sponsor. The order is the order on the site (first the Wix
 * /спонсори order). Each logo's size is read from the file at build time;
 * src/content/data-check.ts fails the build on a missing logo or a bad link.
 */
export interface Partner {
  name: string;
  href: string;
  /** "/media/partners/partners/brevco/logo.png" */
  logo: string;
  width: number;
  height: number;
}

export const partners: readonly Partner[] = data.partners.flatMap((p) => {
  const size = p.logo ? publicImageSize(p.logo) : null;
  return size ? [{ name: p.name.name.trim(), href: p.href.trim(), logo: p.logo, ...size }] : [];
});
