import type { ClassKind } from "@/content/schedule";

/** The small colour square of a class kind (v25/week.css `.mk`), always beside its written label. */
export function Mark({ kind }: { kind: ClassKind }) {
  return <i className={`mk ${kind}`} aria-hidden="true" />;
}
