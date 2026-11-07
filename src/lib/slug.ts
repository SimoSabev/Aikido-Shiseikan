/** Longest address the admin generates for a new post (the part after /post/). */
const MAX_SLUG = 100;

/**
 * A post address from its title, keeping Cyrillic like the Wix addresses do:
 * „Семинар в Гърция (7-10.11.2024 г.)“ becomes `семинар-в-гърция-7-10-11-2024-г`.
 * Lowercase; every run of characters that are not letters or digits becomes one `-`.
 */
export function bgSlug(title: string): string {
  return title
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, MAX_SLUG)
    .replace(/-+$/, "");
}

/** What a post address may look like: lowercase letters and digits in groups joined by single `-`. */
export const SLUG_PATTERN = /^[\p{Ll}\p{Lo}\p{N}]+(?:-[\p{Ll}\p{Lo}\p{N}]+)*$/u;
