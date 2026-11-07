import type { FieldName } from "./booking-copy";

/** What people type between digits: spaces, dashes, brackets, dots, slashes. */
const SEPARATORS = /[\s\-()./]/g;

/** Bulgarian numbers: 0888 123 456, 052 123 456, +359 888 123 456 or 00359 888 123 456. */
function isBulgarianPhone(value: string): boolean {
  const digits = value.replace(SEPARATORS, "");
  return /^(\+359|00359)\d{8,9}$/.test(digits) || /^0\d{8,9}$/.test(digits);
}

/** One rule per field (concept 25): a name of two letters or more, a Bulgarian phone, an age of 3 to 99. */
export function check(name: FieldName, value: string): boolean {
  const v = value.trim();
  if (name === "firstName") return v.length >= 2;
  if (name === "phone") return isBulgarianPhone(v);
  return /^\d{1,2}$/.test(v) && Number(v) >= 3;
}

/** /api/lead accepts digits, spaces, brackets and dashes; dots and slashes become spaces. */
export function normalisePhone(value: string): string {
  return value.replace(/[./]/g, " ").replace(/\s+/g, " ").trim();
}
