"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContext } from "react";
import { shellCopy } from "@/content/navigation";
import { alternateFor } from "@/lib/alternate";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { MissingPage } from "./missing-page";

/**
 * The language switch: a real link to this page in the other language, labelled in that language.
 * On the 404 it goes to the other language's home page (the missing path is missing there too).
 */
export function LangLink({ locale, className }: { locale: Locale; className?: string }) {
  const pathname = usePathname();
  const other: Locale = locale === "bg" ? "en" : "bg";
  const isMissing = useContext(MissingPage);
  const href = isMissing ? localePath(other, "/") : alternateFor(locale, pathname);
  return (
    <Link className={className} href={href} hrefLang={other} lang={other} aria-label={shellCopy[locale].langLabel}>
      {other.toUpperCase()}
    </Link>
  );
}
