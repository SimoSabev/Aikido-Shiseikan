type Size = "sm" | "md" | "lg";

/**
 * The one filled object on a screen: indigo cloth, card-colour text, square-ish (2px),
 * no shadow. Pressing moves it a pixel. Secondary actions are TextLink, never a second box.
 */
const base =
  "inline-flex items-center justify-center gap-2.5 rounded-[var(--radius-s)] bg-cta font-ui font-semibold tracking-[0.01em] text-white " +
  "[transition:background-color_150ms_ease,translate_120ms_var(--ease-out),scale_120ms_var(--ease-out)] " +
  "select-none hover:bg-cta-hover active:translate-y-px active:scale-[0.98] focus-visible:outline-offset-4";

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-5 text-base",
  md: "min-h-14 px-7 text-[1.0625rem]",
  lg: "min-h-14 px-9 text-[1.125rem]",
};

export function buttonClass(extra = "", size: Size = "md"): string {
  return [base, sizes[size], extra].filter(Boolean).join(" ");
}

/** An inline text link: indigo, underlined, a 44px target. Secondary actions are links, never boxes. */
export const linkClass =
  "inline-flex min-h-11 items-center font-ui font-semibold text-ai underline underline-offset-4 hover:text-ai-deep";
