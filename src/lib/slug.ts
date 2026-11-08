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

const LATIN: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ж: "zh", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n",
  о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "ts", ч: "ch", ш: "sh", щ: "sht", ъ: "a",
  ь: "y", ю: "yu", я: "ya",
};

/**
 * A file name from a name, in Latin letters (Bulgarian transliterated): „ПИАР Петров Строй“ becomes
 * `piar-petrov-stroy`. The admin names each sponsor's logo folder with it.
 */
export function fileSlug(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[а-я]/g, (c) => LATIN[c] ?? "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60)
      .replace(/-+$/, "") || "logo"
  );
}

/** What a logo file name may look like: Latin lowercase letters and digits joined by single `-`. */
export const FILE_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** What a post address may look like: lowercase letters and digits in groups joined by single `-`. */
export const SLUG_PATTERN = /^[\p{Ll}\p{Lo}\p{N}]+(?:-[\p{Ll}\p{Lo}\p{N}]+)*$/u;
