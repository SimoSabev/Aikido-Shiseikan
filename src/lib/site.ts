export const SITE_URL = "https://www.aikidoshiseikan.com";

export type Locale = "bg" | "en";
export const locales: readonly Locale[] = ["bg", "en"];

/** Business facts — single source of truth for UI, footer and JSON-LD. */
export const dojo = {
  name: "Шисейкан Айкидо Доджо",
  nameEn: "Shiseikan Aikido Dojo",
  legalBrand: "Aikidoshiseikan",
  phone: "+359 888 005561",
  phoneHref: "tel:+359888005561",
  /** Owner-confirmed primary address (2026-10-11). */
  email: "shiseikan.dojo.varna@gmail.com",
  address: {
    bg: { street: "ул. „Петко Стайнов“ 3, ССБ „Успех“, ет. 4", city: "Варна" },
    en: { street: "3 Petko Staynov St., Uspeh Sports Hall, 4th floor", city: "Varna" },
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
export const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/groups/46210916707/" },
  { name: "Instagram", href: "https://www.instagram.com/aikidoshiseikan/" },
] as const;

export function localePath(locale: Locale, path: string): string {
  const clean = path === "/" ? "" : path;
  return locale === "bg" ? clean || "/" : `/en${clean}`;
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path === "/" ? "" : encodeURI(path)}`;
}
