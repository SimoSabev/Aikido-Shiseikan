import type { InputHTMLAttributes } from "react";
import type { Locale } from "@/lib/site";

export type FieldName = "firstName" | "phone" | "age";

interface FieldCopy {
  label: string;
  hint?: string;
  error: string;
  input: InputHTMLAttributes<HTMLInputElement>;
}

interface BookingCopy {
  fields: Record<FieldName, FieldCopy>;
  optional: string;
  groupLabel: string;
  slotLabel: string;
  noPreference: string;
  chosen: string;
  clear: string;
  sending: string;
  /** the honeypot's label: hidden from people (aria-hidden, off screen), read by bots; in the page's language */
  honeypot: string;
  // OWNER-CONFIRM (Q34): who calls back and how soon is not confirmed, so no person and no deadline are promised.
  /** the visitor's number when the page knows it; after a no-JS post it does not */
  okTitle: (phone: string) => string;
  okText: string;
  okCall: string;
  again: string;
  errors: Record<"rate" | "invalid" | "generic", string>;
  privacy: string;
  privacyLink: string;
}

/**
 * The browser's own checks, used only when the script has not run (the form posts to /api/lead
 * natively). They mirror what the API accepts (src/app/api/lead/route.ts): a name of two
 * characters or more, a phone of digits, spaces, brackets and dashes, an age of 3 to 99. With
 * the script, checks.ts checks first and is stricter (a Bulgarian number), with its own messages.
 */
const PHONE_PATTERN = String.raw`[+0-9][0-9 \(\)\-]{5,}`;
const AGE_PATTERN = "[3-9]|[1-9][0-9]";

/** BG from concept 25 (zapis.html), EN its mirror. Field names are the ones /api/lead reads. */
const bg: BookingCopy = {
  fields: {
    firstName: {
      label: "Вашето име",
      error: "Напишете име.",
      input: { type: "text", autoComplete: "name", autoCapitalize: "words", spellCheck: false, enterKeyHint: "next", minLength: 2, maxLength: 80 },
    },
    phone: {
      label: "Телефон",
      error: "Напишете български номер, например 0888 123 456 или +359 888 123 456.",
      input: { type: "tel", autoComplete: "tel", inputMode: "tel", enterKeyHint: "next", placeholder: "0888 123 456", pattern: PHONE_PATTERN, maxLength: 30 },
    },
    age: {
      label: "Възраст",
      hint: "на човека, който ще тренира",
      error: "Напишете възраст от 3 до 99.",
      input: { type: "text", inputMode: "numeric", pattern: AGE_PATTERN, maxLength: 2, autoComplete: "off", enterKeyHint: "send" },
    },
  },
  optional: "(по избор)",
  groupLabel: "Група",
  slotLabel: "Час",
  noPreference: "Без предпочитание",
  chosen: "Избран час:",
  clear: "Премахнете",
  sending: "Изпращане…",
  honeypot: "Оставете това поле празно",
  okTitle: (phone) => (phone ? `Благодарим! Ще ви се обадим на ${phone}.` : "Благодарим! Ще ви се обадим."),
  okText: "Ще се видим на татамито!",
  okCall: "Ако предпочитате, обадете се вие:",
  again: "Нова заявка",
  errors: {
    rate: "Изпратихте няколко заявки подред. Опитайте пак след минута или ни се обадете:",
    invalid: "Проверете името и телефона и опитайте отново. Или ни се обадете:",
    generic: "Заявката не се изпрати. Опитайте отново или ни се обадете:",
  },
  privacy: "Използваме името и телефона само за да ви се обадим.",
  privacyLink: "Поверителност",
};

const en: BookingCopy = {
  fields: {
    firstName: {
      label: "Your name",
      error: "Please write a name.",
      input: { type: "text", autoComplete: "name", autoCapitalize: "words", spellCheck: false, enterKeyHint: "next", minLength: 2, maxLength: 80 },
    },
    phone: {
      label: "Phone",
      error: "Please write a Bulgarian number, for example 0888 123 456 or +359 888 123 456.",
      input: { type: "tel", autoComplete: "tel", inputMode: "tel", enterKeyHint: "next", placeholder: "0888 123 456", pattern: PHONE_PATTERN, maxLength: 30 },
    },
    age: {
      label: "Age",
      hint: "of the person who will train",
      error: "Please write an age from 3 to 99.",
      input: { type: "text", inputMode: "numeric", pattern: AGE_PATTERN, maxLength: 2, autoComplete: "off", enterKeyHint: "send" },
    },
  },
  optional: "(optional)",
  groupLabel: "Group",
  slotLabel: "Class",
  noPreference: "No preference",
  chosen: "Chosen class:",
  clear: "Remove",
  sending: "Sending…",
  honeypot: "Leave this field empty",
  okTitle: (phone) => (phone ? `Thank you! We will call you on ${phone}.` : "Thank you! We will call you."),
  okText: "See you on the tatami!",
  okCall: "If you prefer, call us:",
  again: "New request",
  errors: {
    rate: "You sent several requests in a row. Please try again in a minute, or call us:",
    invalid: "Please check your name and phone number and try again. Or call us:",
    generic: "The request was not sent. Please try again, or call us:",
  },
  privacy: "We use your name and phone only to call you back.",
  privacyLink: "Privacy",
};

export const bookingCopy: Record<Locale, BookingCopy> = { bg, en };
