import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  prefetch?: boolean;
};

/** A secondary action: underlined indigo text with a light arrow. Never a box. */
export function TextLink({ href, children, className = "", prefetch }: Props) {
  return (
    <Link
      href={href}
      prefetch={prefetch}
      className={`group inline-flex min-h-11 items-center gap-2 font-ui font-semibold text-ai underline decoration-1 underline-offset-[5px] hover:text-ai-deep ${className}`}
    >
      {children}
      <ArrowRight size={18} weight="light" aria-hidden className="flex-none transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5" />
    </Link>
  );
}
