/**
 * Which images inside a post are documents. Posters and flyers are documents, not photographs:
 * they are shown at natural proportions on a paper-deep mat and never get the monochrome
 * treatment (their colour and lettering are the content). Every other image is a photograph and
 * is shown black and white on a mounted plate, like the rest of the site.
 */
const DOCUMENT_FILES = new Set([
  "638786_44155312f5c84662bf639fb2d58a7580.png", // poster: new group for beginners
  "638786_7362da51dba249ba9f19fab57b654115.jpg", // poster: summer camp 2025
  "638786_efb34d8d70d64c7bb90a3c8c8b0894d2.jpg", // flyer: seminar programme 2025
  "cfcc84_cfabe51573be4d138902a664c4c5bf2b.jpg", // flyer: summer camp 2026
  "cfcc84_e3ca9ea387e74dfd8cc1730d702b0d21.png", // poster: beginners course
  "cfcc84_ed2be138913546f1b5d4d6efb07748e1.png", // poster: beginners course, children and adults
]);

export function isDocumentImage(src: string): boolean {
  return DOCUMENT_FILES.has(src.slice(src.lastIndexOf("/") + 1));
}
