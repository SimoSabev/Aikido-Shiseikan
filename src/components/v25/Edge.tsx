/**
 * The wave edge where a blue plane ends: a broad swell behind, the crest in front (v25/heads.css).
 * "dn" sits on the lower edge of its plane; "up" rises from the top edge of the next one.
 * The colour below the wave is the plane's `--next` custom property (white by default).
 */
export function Edge({ dir = "dn" }: { dir?: "dn" | "up" }) {
  return (
    <div className={`edge ${dir}`} aria-hidden="true">
      <i />
      <i />
    </div>
  );
}
