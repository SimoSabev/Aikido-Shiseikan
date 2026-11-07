"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { shellCopy } from "@/content/navigation";
import { isCurrentPath } from "@/lib/alternate";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { LangLink } from "./v25/LangLink";
import { NavLinks } from "./v25/NavLinks";

/** The menu button gives way to the full nav from this width (v25/shell.css, max-width:1219px). */
const WIDE = "(min-width: 1220px)";
/** The blue plane at the top of every v25 page: the hairline appears once it has passed. */
const FIRST_PLANE = ".hero, .phead";

/**
 * The header (concept 25 `.top`): plain white and sticky, the logo, five links, the phone, the
 * language and the one button. Below 1220px a menu button opens a full panel with every page.
 */
export function Header({ locale }: { locale: Locale }) {
  const c = shellCopy[locale];
  const cta = t(locale).cta.freeClass;
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const close = () => setIsOpen(false);
  const freeHref = localePath(locale, "/free-training");

  // The hairline: one observer on the first blue plane, below the header's own height.
  useEffect(() => {
    const plane = document.querySelector(FIRST_PLANE);
    const header = headerRef.current;
    if (!plane || !header || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setIsScrolled(!entry.isIntersecting), {
      rootMargin: `-${header.offsetHeight + 1}px 0px 0px 0px`,
    });
    observer.observe(plane);
    return () => observer.disconnect();
  }, [pathname]);

  // While the menu is open: lock the page, focus the first link, close on Escape or on a wide screen.
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    const wide = window.matchMedia(WIDE);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };
    const onWide = () => wide.matches && setIsOpen(false);
    root.classList.add("lock");
    menuRef.current?.querySelector("a")?.focus();
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.classList.remove("lock");
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [isOpen]);

  return (
    <header className={isScrolled ? "top sc" : "top"} id="top" ref={headerRef}>
      <div className="top-in">
        <Link className="brand" href={localePath(locale, "/")} aria-label={c.homeLabel}>
          <Image src="/media/v25/brand/logo-full-240.webp" width={240} height={269} alt={locale === "bg" ? dojo.name : dojo.nameEn} preload loading="eager" />
        </Link>
        <nav className="nav" aria-label={c.navLabel}>
          <NavLinks locale={locale} items={c.nav} />
        </nav>
        <div className="top-r">
          <a className="top-tel" href={dojo.phoneHref}>
            {dojo.phone}
          </a>
          <LangLink locale={locale} className="top-lang" />
          <Link className="btn btn-blue" href={freeHref} aria-current={isCurrentPath(pathname, freeHref) ? "page" : undefined}>
            {cta}
          </Link>
          <button ref={buttonRef} className="menu-btn" type="button" aria-expanded={isOpen} aria-controls="menu" onClick={() => setIsOpen((v) => !v)}>
            {c.menuButton}
          </button>
        </div>
      </div>
      <div className="menu" id="menu" ref={menuRef} hidden={!isOpen}>
        <nav aria-label={c.menuLabel}>
          <NavLinks locale={locale} items={c.all} onNavigate={close} />
        </nav>
        <div className="menu-b">
          <Link className="btn btn-blue" href={freeHref} onClick={close}>
            {cta}
          </Link>
          <a className="btn btn-soft" href={dojo.phoneHref}>
            {`${c.callLong} ${dojo.phone}`}
          </a>
        </div>
      </div>
    </header>
  );
}
