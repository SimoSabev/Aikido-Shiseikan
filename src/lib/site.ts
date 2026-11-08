import contacts from "../content/data/contacts.json";

export const SITE_URL = "https://www.aikidoshiseikan.com";

export type Locale = "bg" | "en";
export const locales: readonly Locale[] = ["bg", "en"];

/**
 * Business facts — single source of truth for UI, footer and JSON-LD. The phone, email, street and
 * social links come from src/content/data/contacts.json, which the owner edits in the admin
 * (/keystatic, "Контакти"); src/content/data-check.ts fails the build on a bad value. The values
 * there are the Wix site's, unchanged; keep them the same as the Google Business Profile.
 */
export const dojo = {
  name: "Шисейкан Айкидо Доджо",
  nameEn: "Shiseikan Aikido Dojo",
  legalBrand: "Aikidoshiseikan",
  phone: contacts.phone.trim(),
  /** "+359 888 005561" as "tel:+359888005561" */
  phoneHref: `tel:${contacts.phone.replace(/[^\d+]/g, "")}`,
  /** Owner-confirmed primary address (2026-10-11). */
  email: contacts.email.trim(),
  address: {
    bg: { street: contacts.streetBg.trim(), city: "Варна" },
    en: { street: contacts.streetEn.trim(), city: "Varna" },
    country: "BG",
  },
  headInstructor: {
    bg: "Тодор Гетов",
    en: "Todor Getov",
    rank: { bg: "VI Дан Айкикай", en: "6th Dan Aikikai" },
  },
  /** Sensei Getov began Aikido in 1990 (blog post, July 2026). */
  practiceSince: 1990,
  /** "30 години Шисейкан Айкидо Доджо" post, Jan 2025 → founded 1995. Confirm with the dojo. */
  foundedYear: 1995,
  affiliation: "Aikido World Alliance (AWA)",
  /** Map marker used on the Wix site. */
  geo: { lat: 43.228467, lng: 27.897263 },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=43.228467%2C27.897263",
} as const;

/** The dojo's social profiles, for the JSON-LD `sameAs` (src/components/JsonLd.tsx). */
export interface SocialLink {
  name: "Facebook" | "Instagram";
  href: string;
}

/** An empty link in the admin hides that profile. */
export const socialLinks: readonly SocialLink[] = ([
  { name: "Facebook", href: contacts.facebook.trim() },
  { name: "Instagram", href: contacts.instagram.trim() },
] as const satisfies readonly SocialLink[]).filter((link) => link.href);

export function localePath(locale: Locale, path: string): string {
  const clean = path === "/" ? "" : path;
  return locale === "bg" ? clean || "/" : `/en${clean}`;
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path === "/" ? "" : encodeURI(path)}`;
}
