"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { slotById } from "@/content/schedule";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { bookingCopy, type FieldName } from "./booking-copy";
import { BookingDone } from "./BookingDone";
import { ClassPicker, readGroupParam } from "./ClassPicker";
import { NoJsAlerts, NoJsDone, OUTCOME_FRAGMENTS } from "./NoJsOutcome";
import { check, normalisePhone } from "./checks";

type Props = { locale: Locale };

type ErrorKind = "rate" | "invalid" | "generic";
type Status = { name: "idle" | "sending" | "ok" | "error"; error?: ErrorKind; phone?: string; attempt: number };

const FIELDS: readonly FieldName[] = ["firstName", "phone", "age"];
const ERROR_KINDS: readonly ErrorKind[] = ["rate", "invalid", "generic"];

/** ?slot=3-20:00 and ?group=kids from the week, the next-class row and the group cards, read after hydration. */
const noopSubscribe = () => () => {};
const readSearch = () => window.location.search;
const serverSearch = () => "";
const onClient = () => true;
const onServer = () => false;

/** What /api/lead answered a no-JS post with: its 303 lands here with ?sent=1 or ?error=<kind>. */
function outcomeFrom(params: URLSearchParams): Pick<Status, "name" | "error"> | null {
  if (params.get("sent") === "1") return { name: "ok" };
  const error = ERROR_KINDS.find((k) => k === params.get("error"));
  return error ? { name: "error", error } : null;
}

/** The address without the outcome (query and #sent / #error-<kind>), so a reload or a shared link does not show it again. */
function dropOutcome() {
  const url = new URL(window.location.href);
  url.searchParams.delete("sent");
  url.searchParams.delete("error");
  if (OUTCOME_FRAGMENTS.some((f) => url.hash === `#${f}`)) url.hash = "forma";
  window.history.replaceState(null, "", url);
}

function errorKind(status: number): ErrorKind {
  if (status === 429) return "rate";
  if (status === 400 || status === 422) return "invalid";
  return "generic";
}

/**
 * The free-class form (`.bk form`): name, phone, age, then the group and the class,
 * both optional, with the chosen class shown in its kind's colour. Each field is checked when it
 * is left and again on sending; the first bad one takes the focus. The request goes to /api/lead;
 * its answer becomes the thank-you (which takes the focus) or an alert with the phone number.
 * Without the script the form posts to /api/lead itself (the browser checks the fields from the
 * pattern and required attributes) and the API redirects back with ?sent=1#sent or
 * ?error=<kind>#error-<kind>: with no script at all `:target` shows the static block (NoJsOutcome);
 * once the script runs the query shows the same outcome here and is then dropped from the address.
 */
export function BookingForm({ locale }: Props) {
  const c = bookingCopy[locale];
  const d = t(locale);
  const uid = useId();
  const doneRef = useRef<HTMLDivElement>(null);
  const alertRef = useRef<HTMLParagraphElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const focusNameNext = useRef(false);
  const [errors, setErrors] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<Status>({ name: "idle", attempt: 0 });
  const [formKey, setFormKey] = useState(0);

  const search = useSyncExternalStore(noopSubscribe, readSearch, serverSearch);
  const params = new URLSearchParams(search);
  const fromSlot = slotById(params.get("slot") ?? "");
  const fromGroup = readGroupParam(params.get("group"));
  const fromQuery = outcomeFrom(params);
  const queryKey = fromQuery ? `${fromQuery.name}:${fromQuery.error ?? ""}` : "";
  // The browser validates only until the script runs; then checks.ts does, with its own messages.
  const hydrated = useSyncExternalStore(noopSubscribe, onClient, onServer);

  // The outcome in the address is taken once, during render (no effect round trip).
  const [takenSearch, setTakenSearch] = useState("");
  if (fromQuery && search !== takenSearch) {
    setTakenSearch(search);
    setStatus((s) => ({ ...fromQuery, attempt: s.attempt + 1 }));
  }

  useEffect(() => {
    if (queryKey) dropOutcome();
  }, [queryKey]);

  // Move focus to the outcome so it is seen and announced, not left under the fixed phone bar.
  useEffect(() => {
    const target = status.name === "ok" ? doneRef.current : status.name === "error" ? alertRef.current : null;
    if (!target) return;
    target.focus({ preventScroll: true });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
  }, [status.name, status.attempt]);

  useEffect(() => {
    if (status.name !== "idle" || !focusNameNext.current) return;
    focusNameNext.current = false;
    nameRef.current?.focus();
  }, [status.name, formKey]);

  if (status.name === "ok") {
    const again = () => {
      focusNameNext.current = true;
      setErrors({});
      setFormKey((k) => k + 1);
      setStatus((s) => ({ name: "idle", attempt: s.attempt }));
    };
    return <BookingDone ref={doneRef} locale={locale} phone={status.phone ?? ""} onAgain={again} />;
  }

  const judge = (name: FieldName, value: string) => setErrors((prev) => ({ ...prev, [name]: !check(name, value) }));

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.name === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const next = Object.fromEntries(FIELDS.map((name) => [name, !check(name, String(data.get(name) ?? ""))]));
    setErrors(next);
    const first = FIELDS.find((name) => next[name]);
    if (first) {
      form.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const phone = String(data.get("phone") ?? "").trim();
    data.set("phone", normalisePhone(phone));
    const attempt = status.attempt + 1;
    setStatus({ name: "sending", attempt: status.attempt });
    try {
      const res = await fetch("/api/lead", { method: "POST", body: data, headers: { Accept: "application/json" } });
      setStatus(res.ok ? { name: "ok", phone, attempt } : { name: "error", error: errorKind(res.status), attempt });
    } catch {
      setStatus({ name: "error", error: "generic", attempt });
    }
  };

  /** Enter on a field labelled "next" goes to the next field; on the last one it sends. */
  const advance = (e: KeyboardEvent<HTMLInputElement>, name: FieldName) => {
    const next = FIELDS[FIELDS.indexOf(name) + 1];
    if (e.key !== "Enter" || !next || e.nativeEvent.isComposing) return;
    e.preventDefault();
    e.currentTarget.form?.querySelector<HTMLInputElement>(`[name="${next}"]`)?.focus();
  };

  const fieldId = (name: string) => `${uid}-${name}`;
  const isSending = status.name === "sending";

  return (
    <>
      {!hydrated && <NoJsDone locale={locale} />}
      <form key={formKey} action="/api/lead" method="post" onSubmit={onSubmit} noValidate={hydrated} aria-labelledby="h1">
        {!hydrated && <NoJsAlerts locale={locale} />}
        <input type="hidden" name="locale" value={locale} />
        {FIELDS.map((name) => {
          const f = c.fields[name];
          const isBad = Boolean(errors[name]);
          const id = fieldId(name);
          const describedBy = [f.hint && `${id}-hint`, isBad && `${id}-err`].filter(Boolean).join(" ");
          return (
            <div key={name} className={`field${name === "firstName" ? " w" : ""}${isBad ? " bad" : ""}`}>
              <label htmlFor={id}>{f.label}</label>
              {f.hint && (
                <p className="hint" id={`${id}-hint`}>
                  {f.hint}
                </p>
              )}
              <input
                ref={name === "firstName" ? nameRef : undefined}
                id={id}
                name={name}
                required
                aria-invalid={isBad || undefined}
                aria-describedby={describedBy || undefined}
                onBlur={(e) => e.currentTarget.value !== "" && judge(name, e.currentTarget.value)}
                onInput={(e) => isBad && judge(name, e.currentTarget.value)}
                onKeyDown={(e) => advance(e, name)}
                {...f.input}
              />
              {isBad && (
                <p className="err" id={`${id}-err`}>
                  {f.error}
                </p>
              )}
            </div>
          );
        })}

        <ClassPicker key={`${params.get("slot")}|${params.get("group")}`} locale={locale} idPrefix={uid} fromSlot={fromSlot} fromGroup={fromGroup} />

        {/* Honeypot: hidden from people, tempting for bots. */}
        <div aria-hidden="true" className="hp">
          <label>
            {c.honeypot}
            <input name="hp_extra_field" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" />
          </label>
        </div>

        {status.name === "error" && (
          <p ref={alertRef} role="alert" tabIndex={-1} className="falert">
            {c.errors[status.error ?? "generic"]}{" "}
            <a href={dojo.phoneHref} className="nowrap">
              {dojo.phone}
            </a>
          </p>
        )}

        <button className={`btn btn-blue${isSending ? " busy" : ""}`} type="submit" aria-busy={isSending || undefined}>
          {isSending ? c.sending : d.cta.freeClass}
        </button>
        <p className="fpriv">
          {c.privacy}{" "}
          <Link className="lnb" href={localePath(locale, "/privacy-policy")}>
            {c.privacyLink}
          </Link>
        </p>
      </form>
    </>
  );
}
