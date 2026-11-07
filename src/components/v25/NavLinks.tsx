"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/content/navigation";
import { isCurrentPath } from "@/lib/alternate";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";

type Props = {
  locale: Locale;
  items: readonly NavItem[];
  /** called after a link is followed, e.g. to close the menu panel */
  onNavigate?: () => void;
};

/** A run of page links; the page being shown carries aria-current="page" (styled by the concept CSS). */
export function NavLinks({ locale, items, onNavigate }: Props) {
  const pathname = usePathname();
  return items.map((item) => {
    const href = localePath(locale, item.path);
    return (
      <Link key={item.path} href={href} aria-current={isCurrentPath(pathname, href) ? "page" : undefined} onClick={onNavigate}>
        {item.label}
      </Link>
    );
  });
}
