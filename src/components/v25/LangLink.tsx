"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { shellCopy } from "@/content/navigation";
import { alternateFor } from "@/lib/alternate";
import type { Locale } from "@/lib/site";

/** The language switch: a real link to this page in the other language, labelled in that language. */
export function LangLink({ locale, className }: { locale: Locale; className?: string }) {
  const pathname = usePathname();
  const other: Locale = locale === "bg" ? "en" : "bg";
  return (
    <Link className={className} href={alternateFor(locale, pathname)} hrefLang={other} lang={other} aria-label={shellCopy[locale].langLabel}>
      {other.toUpperCase()}
    </Link>
  );
}
