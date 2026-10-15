"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { List, Phone, X } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "./Logo";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

type NavItem = { href: string; label: string };

type Props = { locale: Locale };

/** BG-only pages (posts, blog category) have no EN twin: switch to the EN news list. */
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

const navLink =
  "relative inline-flex min-h-11 items-center whitespace-nowrap px-3 text-base font-medium text-ink-soft transition-colors " +
  "after:absolute after:inset-x-3 after:bottom-1.5 after:h-[2px] after:origin-left after:scale-x-0 after:bg-logo after:transition-transform after:duration-200 after:ease-[var(--ease-out)] " +
  "hover:text-ink hover:after:scale-x-100 aria-[current=page]:text-ink aria-[current=page]:after:scale-x-100";

/**
 * Calm and solid: paper with one hairline, the wordmark, four links, the language and the one
 * button. Phones get a full-height sheet with the same links, the button and the phone number.
 */
export function Header({ locale }: Props) {
  const d = t(locale);
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isKeyboard, setIsKeyboard] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setIsOpen(false);

  const items: NavItem[] = [
    { href: localePath(locale, "/програма"), label: d.nav.schedule },
    { href: localePath(locale, "/курс"), label: d.nav.course },
    { href: localePath(locale, "/новини"), label: d.nav.news },
    { href: "#contact", label: d.nav.contact },
  ];

  // While the phone menu is open: lock scroll, make the page behind it inert,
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

  // The toggle disappears at lg: never leave the page locked behind a menu nobody can close.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    const onChange = () => wide.matches && setIsOpen(false);
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const isActive = (href: string) => decodeURI(pathname) === decodeURI(href);
  const otherLocale: Locale = locale === "bg" ? "en" : "bg";

  return (
    <header className="fixed inset-x-0 top-[var(--notice-h,0px)] z-50 border-b border-rule bg-washi text-ink">
      <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-4">
        <Logo locale={locale} isEager />

        <nav aria-label={locale === "bg" ? "Основна навигация" : "Main navigation"} className="hidden lg:block">
          <ul className="flex items-center">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={navLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href={alternateFor(locale, pathname)}
            hrefLang={otherLocale}
            lang={otherLocale}
            className="inline-flex h-11 min-w-11 items-center justify-center px-2 text-base font-medium text-ink-soft transition-colors hover:text-ink"
            aria-label={otherLocale === "en" ? "EN, English version" : "BG, Българска версия"}
          >
            {otherLocale === "en" ? "EN" : "BG"}
          </Link>
          <Link href={localePath(locale, "/free-training")} className="btn whitespace-nowrap max-sm:hidden">
            {d.cta.freeClass}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="grid h-11 w-11 flex-none place-items-center transition-transform duration-150 ease-[var(--ease-out)] active:scale-95 lg:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            onClick={(e) => {
              // A click with detail 0 came from the keyboard: open without motion.
              setIsKeyboard(e.detail === 0);
              setIsOpen((v) => !v);
            }}
          >
            <span className="sr-only">{isOpen ? d.nav.close : d.nav.menu}</span>
            {isOpen ? <X size={26} weight="light" aria-hidden /> : <List size={26} weight="light" aria-hidden />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!isOpen}
        data-kbd={isKeyboard || undefined}
        className="mobile-nav h-[calc(100dvh-var(--header-h)-var(--notice-h,0px))] overflow-y-auto overscroll-contain bg-washi lg:hidden"
      >
        <nav aria-label={locale === "bg" ? "Мобилна навигация" : "Mobile navigation"} className="container-x pb-[calc(2rem+env(safe-area-inset-bottom,0px))] pt-4">
          <ul className="border-t border-sumi">
            {items.map((item, i) => (
              <li key={item.href} className="border-b border-rule" style={{ "--i": i } as CSSProperties}>
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex min-h-16 items-center text-[1.75rem] font-medium tracking-[-0.02em] aria-[current=page]:text-logo"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={localePath(locale, "/free-training")} onClick={close} className="btn btn-lg mt-8 w-full">
            {d.cta.freeClass}
          </Link>
          <a href={dojo.phoneHref} className="mt-3 flex min-h-12 items-center justify-center gap-2 font-semibold text-ai">
            <Phone size={20} weight="light" aria-hidden />
            {dojo.phone}
          </a>
          <p className="mt-6 text-center text-[0.9375rem] text-ink-soft">{d.cta.reassure}</p>
        </nav>
      </div>
    </header>
  );
}
