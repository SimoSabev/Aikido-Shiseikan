"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useSyncExternalStore } from "react";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { buttonClass } from "./ui";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { kindOf, slotById, slotId } from "@/content/schedule";
import { t } from "@/lib/i18n";

export type LeadKind = "free-training" | "course";

type Props = {
  locale: Locale;
  kind: LeadKind;
};

type Values = Partial<Record<"firstName" | "lastName" | "phone" | "email" | "age", string>>;
type ErrorKind = "rate" | "invalid" | "generic";
type State = { status: "idle" | "ok" | "error"; error?: ErrorKind; values?: Values; attempt?: number };

const FIELDS = ["firstName", "lastName", "phone", "email", "age"] as const;

/** ?slot=3-20:00 from the hero's and timetable's class links (read without a hydration mismatch). */
const noopSubscribe = () => () => {};
const readSlotParam = () => new URLSearchParams(window.location.search).get("slot") ?? "";
const serverSlotParam = () => "";

function snapshot(formData: FormData): Values {
  return Object.fromEntries(FIELDS.map((k) => [k, String(formData.get(k) ?? "")]));
}

/** Server status → one of our own, localised messages (the API's text is never shown). */
function errorKind(status: number): ErrorKind {
  if (status === 429) return "rate";
  if (status === 400 || status === 422) return "invalid";
  return "generic";
}

const copy = {
  bg: {
    firstName: "Име",
    lastName: "Фамилия",
    phone: "Телефонен номер",
    email: "Имейл",
    age: "Възраст",
    agePlaceholder: "напр. 8 или 35",
    submitCourse: "Запиши се за курса",
    sending: "Изпращане…",
    okTitle: "Ще се видим на татамито!",
    okText: "Получихме заявката ви. Ще се свържем с вас до един работен ден.",
    errors: {
      rate: "Изпратихте няколко заявки подред. Опитайте пак след минута или ни се обадете:",
      invalid: "Проверете името и телефона и опитайте отново. Или ни се обадете:",
      generic: "Нещо се обърка при изпращането. Опитайте отново или ни се обадете:",
    },
    privacy: "С изпращането се съгласявате данните ви да бъдат използвани само за връзка с вас.",
    privacyLink: "Политика за поверителност",
    required: "задължително",
  },
  en: {
    firstName: "First name",
    lastName: "Last name",
    phone: "Phone number",
    email: "Email",
    age: "Age",
    agePlaceholder: "e.g. 8 or 35",
    submitCourse: "Sign up for the course",
    sending: "Sending…",
    okTitle: "See you on the tatami!",
    okText: "We’ve received your request and will contact you within one working day.",
    errors: {
      rate: "You sent several requests in a row. Please try again in a minute, or call us:",
      invalid: "Please check your name and phone number and try again. Or call us:",
      generic: "Something went wrong while sending. Please try again, or call us:",
    },
    privacy: "By sending this you agree that we use your details only to contact you.",
    privacyLink: "Privacy policy",
    required: "required",
  },
} as const;

const field =
  "mt-2 block w-full rounded-[var(--radius-s)] border-0 bg-white px-4 py-3.5 text-base text-ink ring-1 ring-ink-faint/70 " +
  "placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-tide-deep";

export function LeadForm({ locale, kind }: Props) {
  const c = copy[locale];
  const d = t(locale);
  const statusRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);

  const [state, formAction, isPending] = useActionState<State, FormData>(async (prev, formData) => {
    const attempt = (prev.attempt ?? 0) + 1;
    try {
      formData.set("kind", kind);
      formData.set("locale", locale);
      const res = await fetch("/api/lead", { method: "POST", body: formData });
      // React resets the form after an action, so keep what the visitor typed.
      if (!res.ok) return { status: "error", error: errorKind(res.status), values: snapshot(formData), attempt };
      return { status: "ok", attempt };
    } catch {
      return { status: "error", error: "generic", values: snapshot(formData), attempt };
    }
  }, { status: "idle" });

  // Move focus to the outcome so it is seen (and announced), not left under the fixed mobile bar.
  useEffect(() => {
    const target = state.status === "ok" ? statusRef.current : state.status === "error" ? errorRef.current : null;
    target?.focus({ preventScroll: true });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target?.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
  }, [state.status, state.attempt]);

  const v = state.values ?? {};
  const slotParam = useSyncExternalStore(noopSubscribe, readSlotParam, serverSlotParam);
  const chosen = kind === "free-training" ? slotById(slotParam) : undefined;

  if (state.status === "ok") {
    return (
      <div
        ref={statusRef}
        role="status"
        tabIndex={-1}
        className="enter-up flex flex-col items-center rounded-[var(--radius-m)] bg-white p-10 text-center text-ink ring-1 ring-ink/8 outline-none"
      >
        <CheckCircle size={64} weight="light" className="text-kids" aria-hidden />
        <p className="mt-5 font-display text-h3">{c.okTitle}</p>
        <p className="mt-3 max-w-sm text-ink-soft">{c.okText}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="rounded-[var(--radius-m)] bg-white p-6 text-ink ring-1 ring-ink/8 sm:p-10">
      <noscript>
        <p className="mb-6 rounded-[var(--radius-s)] bg-washi px-4 py-3">
          {locale === "bg" ? "Формулярът работи с JavaScript. Обадете ни се на " : "The form needs JavaScript. Please call us on "}
          <a href={dojo.phoneHref} className="font-semibold underline underline-offset-4">
            {dojo.phone}
          </a>
        </p>
      </noscript>
      {chosen && (
        <p className="mb-6 rounded-[var(--radius-s)] bg-washi px-4 py-3 text-[0.98rem]">
          {locale === "bg" ? "Избран час: " : "Chosen class: "}
          <strong className="font-semibold">
            {d.days[chosen.day]} {chosen.start}, {d.kinds[kindOf(chosen)].label}
          </strong>
          <input type="hidden" name="slot" value={slotId(chosen)} />
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          {c.firstName} <span className="text-ink-faint">({c.required})</span>
          <input name="firstName" defaultValue={v.firstName} required autoComplete="given-name" autoCapitalize="words" maxLength={80} className={field} />
        </label>
        <label className="block text-sm font-medium">
          {c.lastName}
          <input name="lastName" defaultValue={v.lastName} autoComplete="family-name" autoCapitalize="words" maxLength={80} className={field} />
        </label>
        <label className="block text-sm font-medium">
          {c.phone} <span className="text-ink-faint">({c.required})</span>
          <input name="phone" defaultValue={v.phone} type="tel" required autoComplete="tel" inputMode="tel" maxLength={30} className={field} />
        </label>
        {kind === "free-training" ? (
          <label className="block text-sm font-medium">
            {c.age} <span className="text-ink-faint">({c.required})</span>
            <input
              name="age"
              defaultValue={v.age}
              type="text"
              required
              inputMode="numeric"
              pattern="[0-9]{1,2}"
              maxLength={2}
              autoComplete="off"
              enterKeyHint="send"
              placeholder={c.agePlaceholder}
              className={field}
            />
          </label>
        ) : (
          <label className="block text-sm font-medium">
            {c.email} <span className="text-ink-faint">({c.required})</span>
            <input name="email" defaultValue={v.email} type="email" required autoComplete="email" maxLength={120} className={field} />
          </label>
        )}
      </div>

      {/* Honeypot: hidden from people, tempting for bots */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this field empty
          <input name="hp_extra_field" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" />
        </label>
      </div>

      {state.status === "error" && (
        <p ref={errorRef} role="alert" tabIndex={-1} className="enter-fade mt-6 rounded-[var(--radius-s)] bg-hanko/8 px-4 py-3 text-[0.95rem] text-hanko outline-none">
          {c.errors[state.error ?? "generic"]}{" "}
          <a href={dojo.phoneHref} className="whitespace-nowrap font-semibold underline underline-offset-4">
            {dojo.phone}
          </a>
        </p>
      )}

      <button type="submit" disabled={isPending} className={buttonClass("primary", "mt-8 w-full disabled:opacity-60 sm:w-auto")}>
        {isPending ? c.sending : kind === "free-training" ? d.cta.freeClass : c.submitCourse}
      </button>

      <p className="mt-6 text-xs leading-relaxed text-ink-faint">
        {c.privacy}{" "}
        <Link href={localePath(locale, "/privacy-policy")} className="underline underline-offset-2">
          {c.privacyLink}
        </Link>
      </p>
    </form>
  );
}
