"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react/dist/ssr";

type Item = { href: string; label: string };

/**
 * Phone menu for the lab directions: a toggle and a full-height sheet below the bar.
 * Escape closes it, focus returns to the toggle, the page behind is locked. Styled via lm-*.
 */
export function LabMenu({ items, cta, phone, phoneHref }: { items: readonly Item[]; cta: string; phone: string; phoneHref: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const toggle = toggleRef.current;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <button ref={toggleRef} type="button" className="lm-toggle" aria-expanded={isOpen} aria-controls="lab-menu" onClick={() => setIsOpen((v) => !v)}>
        {isOpen ? <X size={24} weight="light" aria-hidden /> : <List size={24} weight="light" aria-hidden />}
        <span className="sr-only">{isOpen ? "Затвори" : "Меню"}</span>
      </button>
      <div id="lab-menu" className="lm-sheet" data-open={isOpen || undefined} hidden={!isOpen}>
        <nav aria-label="Мобилна навигация">
          <ul>
            {items.map((item, i) => (
              <li key={item.href} style={{ "--i": i } as React.CSSProperties}>
                <Link href={item.href} onClick={() => setIsOpen(false)} className="lm-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/free-training" onClick={() => setIsOpen(false)} className="btn btn-lg lm-cta">
            {cta}
          </Link>
          <a href={phoneHref} className="lm-phone">
            {phone}
          </a>
        </nav>
      </div>
    </>
  );
}
