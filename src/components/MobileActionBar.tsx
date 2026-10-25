"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Phone } from "@phosphor-icons/react/dist/ssr";
import { buttonClass } from "./ui";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

/** The hero button, and anything that already is the sign-up: the bar must not repeat or cover them. */
const HERO_CTA = "[data-hero-cta]";
const FORM_TARGETS = "#zapishi-se, form";
/** Pages that already are the sign-up form: the bar would only cover it. */
const FORM_PAGES = /\/(free-training|курс|програма)\/?$/;

/**
 * Phones: the call + sign-up bar. It never repeats the hero button: it slides
 * in only after the hero button has left the viewport (or on pages without
 * one), and slides out while the sign-up band or any form is on screen.
 * IntersectionObserver only, no scroll listener.
 */
export function MobileActionBar({ locale }: { locale: Locale }) {
  const d = t(locale);
  const pathname = usePathname();
  const [isHeroCtaVisible, setIsHeroCtaVisible] = useState(true);
  const [isFormVisible, setIsFormVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(HERO_CTA);
    const forms = [...document.querySelectorAll(FORM_TARGETS)];
    const visible = new Set<Element>();

    const heroObserver = new IntersectionObserver((entries) => setIsHeroCtaVisible(entries[entries.length - 1].isIntersecting));
    const formObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setIsFormVisible(visible.size > 0);
    });

    // Pages without a hero button show the bar from the first frame on.
    const noHeroFrame = hero ? 0 : requestAnimationFrame(() => setIsHeroCtaVisible(false));
    if (hero) heroObserver.observe(hero);
    forms.forEach((el) => formObserver.observe(el));

    return () => {
      cancelAnimationFrame(noHeroFrame);
      heroObserver.disconnect();
      formObserver.disconnect();
      setIsFormVisible(false);
    };
  }, [pathname]);

  const path = decodeURI(pathname);
  const isFormPage = FORM_PAGES.test(path);
  const isHome = path === localePath(locale, "/");
  const isShown = !isFormPage && !isHeroCtaVisible && !isFormVisible;

  return (
    <div
      inert={!isShown}
      data-print-hide=""
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-washi px-[var(--gutter)] pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] transition-transform duration-300 ease-[var(--ease-out)] motion-reduce:transition-none sm:hidden ${
        isShown ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="flex items-center gap-3">
        <a
          href={dojo.phoneHref}
          className="grid size-14 flex-none place-items-center rounded-[var(--radius-s)] border border-ai/40 text-ai transition-transform duration-150 ease-[var(--ease-out)] active:scale-95"
          aria-label={`${d.cta.call} ${dojo.phone}`}
        >
          <Phone size={24} weight="light" aria-hidden />
        </a>
        <Link href={isHome ? "#zapishi-se" : localePath(locale, "/free-training")} className={buttonClass("min-w-0 flex-1 whitespace-nowrap")}>
          {d.cta.freeClass}
        </Link>
      </div>
    </div>
  );
}
