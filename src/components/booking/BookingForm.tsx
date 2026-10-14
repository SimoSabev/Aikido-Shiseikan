"use client";

import Link from "next/link";
import { useActionState, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import type { FormEvent } from "react";
import { CheckCircle, Phone } from "@phosphor-icons/react/dist/ssr";
import type { ClassKind } from "@/content/schedule";
import { kindOf, slotById, slotId } from "@/content/schedule";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { timeLines } from "@/lib/schedule-text";
import { bookingCopy, type FieldName } from "./booking-copy";

export type BookingKind = "free-training" | "course";

type Props = { locale: Locale; kind: BookingKind };

type Values = Partial<Record<FieldName | "group", string>>;
type ErrorKind = "rate" | "invalid" | "generic";
type State = { status: "idle" | "ok" | "error"; error?: ErrorKind; values?: Values; attempt?: number };

/** The order in which a visitor thinks about it: children first, then adults, then the shared Sunday class. */
const GROUPS: readonly ClassKind[] = ["kids", "adults", "morning", "mixed"];
const PHONE = /^[+\d][\d\s()-]{5,}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** ?slot=3-20:00 from the hero rows and the timetable, read after hydration without a mismatch. */
const noopSubscribe = () => () => {};
const readSlotParam = () => new URLSearchParams(window.location.search).get("slot") ?? "";
const serverSlotParam = () => "";

function errorKind(status: number): ErrorKind {
  if (status === 429) return "rate";
  if (status === 400 || status === 422) return "invalid";
  return "generic";
}

/** One rule per field; the message comes from the copy so BG and EN stay mirrored. */
function check(name: FieldName, value: string): boolean {
  const v = value.trim();
  if (name === "firstName") return v.length > 0;
  if (name === "phone") return PHONE.test(v);
  if (name === "age") return /^\d{1,2}$/.test(v) && Number(v) >= 3;
  if (name === "email") return EMAIL.test(v);
  return true;
}

/**
 * The booking form. Few, large fields: name, phone, age and (optionally) the group, with the class
 * from ?slot= already chosen. Errors are checked when a field is left and again on sending, shown
 * under the field and announced; the server answer becomes a success, error or rate-limit message,
 * always with the phone number as the other way in. Styled through the bf-* classes.
 */
export function BookingForm({ locale, kind }: Props) {
  const c = bookingCopy[locale];
  const d = t(locale);
  const uid = useId();
  const statusRef = useRef<HTMLDivElement>(null);
  const alertRef = useRef<HTMLParagraphElement>(null);
  const [errors, setErrors] = useState<Partial<Record<FieldName, boolean>>>({});
  const fields: readonly FieldName[] = kind === "course" ? ["firstName", "phone", "email"] : ["firstName", "phone", "age"];

  const slotParam = useSyncExternalStore(noopSubscribe, readSlotParam, serverSlotParam);
  const chosen = kind === "free-training" ? slotById(slotParam) : undefined;
  const [group, setGroup] = useState<string | undefined>(undefined);
  const activeGroup = group ?? (chosen ? kindOf(chosen) : "");

  const [state, formAction, isPending] = useActionState<State, FormData>(async (prev, formData) => {
    const attempt = (prev.attempt ?? 0) + 1;
    const values = Object.fromEntries([...fields, "group"].map((k) => [k, String(formData.get(k) ?? "")])) as Values;
    try {
      formData.set("kind", kind);
      formData.set("locale", locale);
      const res = await fetch("/api/lead", { method: "POST", body: formData });
      if (!res.ok) return { status: "error", error: errorKind(res.status), values, attempt };
      return { status: "ok", values, attempt };
    } catch {
      return { status: "error", error: "generic", values, attempt };
    }
  }, { status: "idle" });

  // Move focus to the outcome so it is seen and announced, not left under the fixed mobile bar.
  useEffect(() => {
    const target = state.status === "ok" ? statusRef.current : state.status === "error" ? alertRef.current : null;
    if (!target) return;
    target.focus({ preventScroll: true });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
  }, [state.status, state.attempt]);

  const v = state.values ?? {};

  if (state.status === "ok") {
    return (
      <div ref={statusRef} role="status" tabIndex={-1} className="bf-done enter-up outline-none">
        <CheckCircle size={44} weight="light" aria-hidden className="bf-done-icon" />
        <p className="bf-done-title">{c.okTitle(v.firstName ?? "")}</p>
        <p className="bf-done-text">{c.okText(v.phone ?? "")}</p>
        <p className="bf-done-text">
          {c.okCall}{" "}
          <a href={dojo.phoneHref} className="bf-link whitespace-nowrap">
            {dojo.phone}
          </a>
        </p>
      </div>
    );
  }

  const onBlur = (name: FieldName) => (e: { currentTarget: HTMLInputElement }) => {
    const value = e.currentTarget.value;
    // Only judge a field once something was typed, or when it was already marked.
    if (value || errors[name]) setErrors((prev) => ({ ...prev, [name]: !check(name, value) }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    const next = Object.fromEntries(fields.map((name) => [name, !check(name, String(new FormData(form).get(name) ?? ""))]));
    setErrors(next);
    const first = fields.find((name) => next[name]);
    if (first) {
      e.preventDefault();
      form.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
    }
  };

  const fieldId = (name: string) => `${uid}-${name}`;
  const keepSlot = chosen && (!activeGroup || activeGroup === kindOf(chosen));

  return (
    <form action={formAction} onSubmit={onSubmit} noValidate className="bf">
      <noscript>
        <p className="bf-note">
          {c.noScript}{" "}
          <a href={dojo.phoneHref} className="bf-link">
            {dojo.phone}
          </a>
        </p>
      </noscript>

      {kind === "free-training" && (
        <fieldset className="bf-group">
          <legend className="bf-label">
            {c.groupLegend} <span className="bf-optional">({c.optional})</span>
          </legend>
          {keepSlot && chosen && (
            <p className="bf-chosen">
              {c.chosen}{" "}
              <strong>
                {d.days[chosen.day]}, {chosen.start}
              </strong>
              <input type="hidden" name="slot" value={slotId(chosen)} />
            </p>
          )}
          <div className="bf-choices">
            {GROUPS.map((k) => (
              <label key={k} className="bf-choice" data-kind={k}>
                <input type="radio" name="group" value={k} checked={activeGroup === k} onChange={() => setGroup(k)} />
                <span className="bf-choice-body">
                  <span className="bf-choice-title">{d.kinds[k].label}</span>
                  {d.kinds[k].note && <span className="bf-choice-note">{d.kinds[k].note}</span>}
                  <span className="bf-choice-time">
                    {timeLines(k, locale)
                      .map((l) => `${l.days}, ${l.time}`)
                      .join("; ")}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="bf-fields">
        {fields.map((name) => {
          const f = c.fields[name];
          const invalid = Boolean(errors[name]);
          const id = fieldId(name);
          return (
            <div key={name} className="bf-field" data-invalid={invalid || undefined}>
              <label htmlFor={id} className="bf-label">
                {f.label}
              </label>
              {f.hint && (
                <p id={`${id}-hint`} className="bf-hint">
                  {f.hint}
                </p>
              )}
              <input
                id={id}
                name={name}
                defaultValue={v[name]}
                required
                aria-invalid={invalid || undefined}
                aria-describedby={[f.hint && `${id}-hint`, invalid && `${id}-err`].filter(Boolean).join(" ") || undefined}
                onBlur={onBlur(name)}
                onInput={() => invalid && setErrors((prev) => ({ ...prev, [name]: false }))}
                className="bf-input"
                {...f.input}
              />
              {invalid && (
                <p id={`${id}-err`} className="bf-error enter-fade">
                  {f.error}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Honeypot: hidden from people, tempting for bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this field empty
          <input name="hp_extra_field" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" />
        </label>
      </div>

      {state.status === "error" && (
        <p ref={alertRef} role="alert" tabIndex={-1} className="bf-alert enter-fade outline-none">
          {c.errors[state.error ?? "generic"]}{" "}
          <a href={dojo.phoneHref} className="bf-link whitespace-nowrap">
            {dojo.phone}
          </a>
        </p>
      )}

      <div className="bf-actions">
        <button type="submit" disabled={isPending} aria-busy={isPending || undefined} className="btn btn-lg bf-submit">
          {isPending ? c.sending : kind === "free-training" ? d.cta.freeClass : c.submitCourse}
        </button>
        <a href={dojo.phoneHref} className="bf-call">
          <Phone size={20} weight="light" aria-hidden />
          <span>
            {c.orCall} <span className="whitespace-nowrap font-semibold">{dojo.phone}</span>
          </span>
        </a>
      </div>

      <p className="bf-privacy">
        {c.privacy}{" "}
        <Link href={localePath(locale, "/privacy-policy")} className="bf-link">
          {c.privacyLink}
        </Link>
      </p>
    </form>
  );
}
