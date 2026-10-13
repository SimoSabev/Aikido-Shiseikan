"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useScroll } from "motion/react";
import { Logo } from "./Logo";
import { buttonClass } from "./ui";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

type NavItem = { href: string; label: string };

type Props = { locale: Locale };

/** BG-only pages (posts, blog category) have no EN twin — switch to the EN news list. */
const BG_ONLY = /^\/(post\/|новини\/categories\/)/;

/** Every other BG URL has an /en twin with the same slug (mirrors Wix Multilingual). */
function alternateFor(locale: Locale, pathname: string): string {
  if (locale === "bg") {
    if (BG_ONLY.test(decodeURI(pathname))) return "/en/новини";
    return pathname === "/" ? "/en" : `/en${pathname}`;
  }
  const stripped = pathname.replace(/^\/en(?=\/|$)/, "");
  return stripped || "/";
}

/** Scrolled past the top? Read from Motion's scroll value (no raw scroll listener). */
function useScrolled(threshold = 24): boolean {
  const { scrollY } = useScroll();
  return useSyncExternalStore(
    (onChange) => scrollY.on("change", onChange),
    () => scrollY.get() > threshold,
    () => false,
  );
}

// avoid-ai-design-ignore-file: K3 (blur only on the fixed nav over scrolling content)
export function Header({ locale }: Props) {
  const d = t(locale);
  const pathname = usePathname();
  const isScrolled = useScrolled();
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setIsOpen(false);

  const items: NavItem[] = [
    { href: localePath(locale, "/програма"), label: d.nav.schedule },
    { href: localePath(locale, "/курс"), label: d.nav.course },
    { href: localePath(locale, "/новини"), label: d.nav.news },
    { href: localePath(locale, "/спонсори"), label: d.nav.sponsors },
    { href: "#contact", label: d.nav.contact },
  ];

  // While the mobile menu is open: lock scroll, make the page behind it inert,
  // close on Escape, and hand focus back to the toggle when it closes.
  useEffect(() => {
    if (!isOpen) return;
    const behind = [document.getElementById("main"), document.getElementById("contact")];
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    const toggle = toggleRef.current;
    document.body.style.overflow = "hidden";
    behind.forEach((el) => el?.setAttribute("inert", ""));
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      behind.forEach((el) => el?.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [isOpen]);

  const isActive = (href: string) => decodeURI(pathname) === decodeURI(href);
  const otherLocale: Locale = locale === "bg" ? "en" : "bg";
  const alternatePath = alternateFor(locale, pathname);

  return (
    <header
      // Constant blur; scrolling only fades in a solid layer and a hairline (opacity, nothing else).
      className={`fixed inset-x-0 top-0 z-50 bg-washi/75 text-ink backdrop-blur-lg backdrop-saturate-150 before:absolute before:inset-0 before:-z-10 before:bg-washi before:opacity-0 before:transition-opacity before:duration-200 before:ease-[var(--ease-out)] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-ink/10 after:opacity-0 after:transition-opacity after:duration-200 ${
        isScrolled || isOpen ? "before:opacity-90 after:opacity-100" : ""
      }`}
    >
      <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-3 sm:gap-6">
        <Logo locale={locale} />

        <nav aria-label={locale === "bg" ? "Основна навигация" : "Main navigation"} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative whitespace-nowrap rounded-[var(--radius-s)] px-3 py-2 text-[0.94rem] text-ink-soft transition-colors hover:text-ink aria-[current=page]:text-ink after:absolute after:inset-x-3 after:-bottom-0.5 after:h-[2px] after:origin-left after:scale-x-0 after:bg-tide after:transition-transform after:duration-200 after:ease-[var(--ease-out)] hover:after:scale-x-100 aria-[current=page]:after:scale-x-100`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={alternatePath}
            hrefLang={otherLocale}
            lang={otherLocale}
            className="grid h-11 min-w-11 place-items-center rounded-[var(--radius-m)] bg-white/70 px-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft ring-1 ring-ink/10 transition-[color,box-shadow,scale] duration-150 hover:text-ink hover:ring-ink/30 active:scale-[0.97]"
            aria-label={otherLocale === "en" ? "EN, English version" : "BG, Българска версия"}
          >
            {otherLocale}
          </Link>
          <Link href={localePath(locale, "/free-training")} className={buttonClass("primary", "whitespace-nowrap max-sm:hidden", "sm")}>
            {d.cta.freeClass}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="grid h-11 w-11 flex-none place-items-center rounded-[var(--radius-m)] bg-white/70 ring-1 ring-ink/10 transition-[box-shadow,scale] duration-150 hover:ring-ink/30 active:scale-[0.97] xl:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsOpen((v) => !v)}
          >
            <span className="sr-only">{isOpen ? d.nav.close : d.nav.menu}</span>
            <span aria-hidden className="relative block h-3 w-5">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${isOpen ? "translate-y-[5px] rotate-45" : ""}`}
              />
              <span
                className={`absolute bottom-0 left-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${isOpen ? "-translate-y-[5.5px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!isOpen}
        className="mobile-nav h-[calc(100dvh-var(--header-h))] overflow-y-auto overscroll-contain border-t border-ink/5 bg-paper xl:hidden"
      >
        <nav aria-label={locale === "bg" ? "Мобилна навигация" : "Mobile navigation"} className="container-x py-8">
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.href} className="border-b border-ink/8">
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex items-baseline gap-4 py-5 font-display text-3xl text-ink aria-[current=page]:text-ai"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={localePath(locale, "/free-training")} onClick={close} className={buttonClass("primary", "mt-10 w-full")}>
            {d.cta.freeClass}
          </Link>
          <p className="mt-4 text-center text-sm text-ink-soft">{d.cta.reassure}</p>
        </nav>
      </div>
    </header>
  );
}
