import type { Locale } from "./site";

/** BG-only pages (posts, blog category) have no EN twin: switch to the EN news list. */
const BG_ONLY = /^\/(post\/|новини\/categories\/)/;

/** The same page in the other language: every BG URL has an /en twin with the same slug (as on Wix). */
export function alternateFor(locale: Locale, pathname: string): string {
  if (locale === "bg") {
    if (BG_ONLY.test(decodeURI(pathname))) return "/en/новини";
    return pathname === "/" ? "/en" : `/en${pathname}`;
  }
  const stripped = pathname.replace(/^\/en(?=\/|$)/, "");
  return stripped || "/";
}

/** True when a link points at the page being shown (paths compared decoded, Cyrillic slugs included). */
export function isCurrentPath(pathname: string, href: string): boolean {
  return decodeURI(pathname) === decodeURI(href);
}
