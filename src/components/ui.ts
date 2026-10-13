type Variant = "primary" | "ghost" | "light" | "outline-light";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-[var(--radius-m)] font-semibold " +
  "[transition:background-color_150ms_ease,color_150ms_ease,box-shadow_150ms_ease,scale_120ms_var(--ease-out)] " +
  "select-none active:scale-[0.97] focus-visible:outline-offset-4";

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-5 text-[0.94rem]",
  md: "min-h-12 px-6 text-[0.98rem]",
  lg: "min-h-14 px-8 text-[1.06rem]",
};

const variants: Record<Variant, string> = {
  primary: "bg-cta text-white hover:bg-cta-hover",
  ghost: "text-ink ring-1 ring-ink/20 hover:ring-ink/50 hover:bg-white",
  light: "bg-white text-ink hover:bg-mist",
  "outline-light": "text-white ring-1 ring-white/35 hover:ring-white/80 hover:bg-white/5",
};

export function buttonClass(variant: Variant = "primary", extra = "", size: Size = "md"): string {
  return [base, sizes[size], variants[variant], extra].filter(Boolean).join(" ");
}
