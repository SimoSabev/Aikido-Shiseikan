import data from "./data/notice.json";

/**
 * Site-wide notice above the header (a cancelled class, a holiday closure, a changed time), or
 * `null` for none. The owner sets it in the admin (/keystatic, "Съобщение над менюто"), which
 * writes src/content/data/notice.json: tick "Показвай съобщението" and fill both languages.
 * It shows only when it is switched on and both texts are filled. Keep it to one short
 * sentence that states the day and the time, with no dashes.
 */
const bg = data.bg.trim();
const en = data.en.trim();

export const notice: { bg: string; en: string } | null = data.show && bg && en ? { bg, en } : null;
