type Size = "sm" | "md" | "lg";

/**
 * The one filled object on a screen (.btn in globals.css): ink-blue, white text, 2px radius,
 * no shadow, scale(.97) on press. "sm" is the 44px header size; "md" and "lg" are 56px.
 * Secondary actions are TextLink, never a second box.
 */
export function buttonClass(extra = "", size: Size = "md"): string {
  return ["btn", size === "sm" ? "" : "btn-lg", extra].filter(Boolean).join(" ");
}

/** An inline text link: ink-blue, underlined, a 44px target. Secondary actions are links, never boxes. */
export const linkClass = "inline-flex min-h-11 items-center font-semibold text-ai underline underline-offset-4 hover:text-ai-deep";
