/**
 * The outcomes of a free-class request, in one place for the three sides that must agree:
 * POST /api/lead (its status codes and the 303 address of a no-JS post), NoJsOutcome (the static
 * blocks named by the fragment) and BookingForm (the query it reads and the status it maps).
 * Plain module: no "use client", no server-only.
 */

/** The alerts, in the order NoJsOutcome writes them. */
export const ERROR_KINDS = ["invalid", "rate", "generic"] as const;
export type ErrorKind = (typeof ERROR_KINDS)[number];

/** What the API can answer. "malformed" (an unreadable body) is shown to people as "invalid". */
export type LeadOutcome = "sent" | "malformed" | ErrorKind;

/** The status code of each outcome; BookingForm maps them back with errorKindFor(). */
export const OUTCOME_STATUS: Record<LeadOutcome, number> = { sent: 200, malformed: 400, invalid: 422, rate: 429, generic: 502 };

const shown = (outcome: LeadOutcome): "sent" | ErrorKind => (outcome === "malformed" ? "invalid" : outcome);

/** The query a no-JS post is redirected with, read by BookingForm once its script runs. */
export function outcomeQuery(outcome: LeadOutcome): string {
  const kind = shown(outcome);
  return kind === "sent" ? "sent=1" : `error=${kind}`;
}

/** The id of the static block (NoJsOutcome) that `:target` shows when no script runs. */
export function outcomeFragment(outcome: LeadOutcome): string {
  const kind = shown(outcome);
  return kind === "sent" ? "sent" : `error-${kind}`;
}

/** Every fragment a redirect can carry. */
export const OUTCOME_FRAGMENTS: readonly string[] = (["sent", ...ERROR_KINDS] as const).map((k) => outcomeFragment(k));

export type QueryOutcome = { name: "ok" } | { name: "error"; error: ErrorKind };

/** The outcome named in the address (?sent=1 or ?error=<kind>), or null. */
export function outcomeFrom(params: URLSearchParams): QueryOutcome | null {
  if (params.get("sent") === "1") return { name: "ok" };
  const error = ERROR_KINDS.find((k) => k === params.get("error"));
  return error ? { name: "error", error } : null;
}

/** The alert for a failed fetch(): 429 is "rate", 400 and 422 "invalid", anything else "generic". */
export function errorKindFor(status: number): ErrorKind {
  if (status === OUTCOME_STATUS.rate) return "rate";
  if (status === OUTCOME_STATUS.malformed || status === OUTCOME_STATUS.invalid) return "invalid";
  return "generic";
}
