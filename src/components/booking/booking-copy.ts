import type { InputHTMLAttributes } from "react";
import type { Locale } from "@/lib/site";

export type FieldName = "firstName" | "phone" | "age" | "email";

interface FieldCopy {
  label: string;
  hint?: string;
  error: string;
  input: InputHTMLAttributes<HTMLInputElement>;
}

interface BookingCopy {
  groupLegend: string;
  optional: string;
  chosen: string;
  fields: Record<FieldName, FieldCopy>;
  sending: string;
  submitCourse: string;
  orCall: string;
  noScript: string;
  // OWNER-CONFIRM (Q34): who calls back and how soon is not confirmed, so no person and no deadline are promised.
  okTitle: (name: string) => string;
  okText: (phone: string) => string;
  okCall: string;
  errors: Record<"rate" | "invalid" | "generic", string>;
  privacy: string;
  privacyLink: string;
}

const bg: BookingCopy = {
  groupLegend: "За коя група",
  optional: "по желание",
  chosen: "Избран час:",
  fields: {
    firstName: {
      label: "Име",
      error: "Напишете име, за да знаем кого търсим.",
      input: { type: "text", autoComplete: "name", autoCapitalize: "words", maxLength: 80 },
    },
    phone: {
      label: "Телефон",
      hint: "Ще ви се обадим на него, за да изберем ден.",
      error: "Проверете телефона, например 0888 123 456.",
      input: { type: "tel", autoComplete: "tel", inputMode: "tel", maxLength: 30 },
    },
    age: {
      label: "Възраст",
      hint: "На детето или вашата, с цифри.",
      error: "Напишете възраст с цифри, например 8 или 35.",
      input: { type: "text", inputMode: "numeric", maxLength: 2, autoComplete: "off", enterKeyHint: "send" },
    },
    email: {
      label: "Имейл",
      error: "Проверете имейла, например ime@primer.bg.",
      input: { type: "email", autoComplete: "email", maxLength: 120 },
    },
  },
  sending: "Изпращане…",
  submitCourse: "Запиши се за курса",
  orCall: "или се обадете:",
  noScript: "Формулярът работи с JavaScript. Обадете ни се на",
  okTitle: (name) => (name ? `Благодарим, ${name}. Заявката е изпратена.` : "Благодарим. Заявката е изпратена."),
  okText: (phone) => (phone ? `Ще ви се обадим на ${phone}, за да изберем ден за първата ви тренировка.` : "Ще ви се обадим, за да изберем ден за първата ви тренировка."),
  okCall: "Ако предпочитате, обадете се вие:",
  errors: {
    rate: "Изпратихте няколко заявки подред. Опитайте пак след минута или ни се обадете:",
    invalid: "Проверете името и телефона и опитайте отново. Или ни се обадете:",
    generic: "Заявката не се изпрати. Опитайте отново или ни се обадете:",
  },
  privacy: "Използваме данните само за да се свържем с вас.",
  privacyLink: "Политика за поверителност",
};

const en: BookingCopy = {
  groupLegend: "Which group",
  optional: "optional",
  chosen: "Chosen class:",
  fields: {
    firstName: {
      label: "Name",
      error: "Please write a name so we know whom to ask for.",
      input: { type: "text", autoComplete: "name", autoCapitalize: "words", maxLength: 80 },
    },
    phone: {
      label: "Phone",
      hint: "We will call you on it to choose a day.",
      error: "Please check the phone number, for example 0888 123 456.",
      input: { type: "tel", autoComplete: "tel", inputMode: "tel", maxLength: 30 },
    },
    age: {
      label: "Age",
      hint: "The child’s or yours, in numbers.",
      error: "Please write the age in numbers, for example 8 or 35.",
      input: { type: "text", inputMode: "numeric", maxLength: 2, autoComplete: "off", enterKeyHint: "send" },
    },
    email: {
      label: "Email",
      error: "Please check the email, for example name@example.com.",
      input: { type: "email", autoComplete: "email", maxLength: 120 },
    },
  },
  sending: "Sending…",
  submitCourse: "Sign up for the course",
  orCall: "or call:",
  noScript: "The form needs JavaScript. Please call us on",
  okTitle: (name) => (name ? `Thank you, ${name}. Your request is sent.` : "Thank you. Your request is sent."),
  okText: (phone) => (phone ? `We will call you on ${phone} to choose a day for your first class.` : "We will call you to choose a day for your first class."),
  okCall: "If you prefer, call us:",
  errors: {
    rate: "You sent several requests in a row. Please try again in a minute, or call us:",
    invalid: "Please check your name and phone number and try again. Or call us:",
    generic: "The request was not sent. Please try again, or call us:",
  },
  privacy: "We use your details only to contact you.",
  privacyLink: "Privacy policy",
};

export const bookingCopy: Record<Locale, BookingCopy> = { bg, en };
