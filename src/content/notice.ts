/**
 * Site-wide notice. `null` shows nothing.
 *
 * To show a banner above the header (a cancelled class, a holiday closure, a
 * changed time), replace `null` with one short sentence per language, then
 * rebuild and redeploy. Keep it to one or two lines and state the day and
 * the time, for example:
 *
 *   export const notice = {
 *     bg: "Тренировката във вторник, 19:00, се отменя.",
 *     en: "The Tuesday 19:00 class is cancelled.",
 *   };
 *
 * Set it back to `null` when it no longer applies. No dashes in the text.
 */
export const notice: { bg: string; en: string } | null = null;
