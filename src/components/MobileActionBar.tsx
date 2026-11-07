"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { shellCopy } from "@/content/navigation";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { Icon } from "./v25/Icon";

/** The first blue plane: the bar waits until it has scrolled past. */
const FIRST_PLANE = ".hero, .phead";
/** What already is the sign-up: the final band, the booking section, any form. The bar never covers them. */
const COVERS = ".band, .bk, form";

/**
 * Phones (concept 25 `.mbar`): the sign-up button with the phone beside it. It slides in after the
 * first blue plane and out while the final band or a form is on screen. IntersectionObserver only.
 * Without JavaScript the CSS shows it all the time (v25/shell.css).
 */
export function MobileActionBar({ locale }: { locale: Locale }) {
  const c = shellCopy[locale];
  const pathname = usePathname();
  const [isShown, setIsShown] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const plane = document.querySelector(FIRST_PLANE);
    const header = document.getElementById("top");
    const seen = new Set<Element>();
    let isPast = false;
    const update = () => setIsShown(isPast && seen.size === 0);

    // Every page opens with .hero or .phead; should one ever lack it, the bar may show at once.
    const planeObserver = plane
      ? new IntersectionObserver(
          ([entry]) => {
            isPast = !entry.isIntersecting && entry.boundingClientRect.top < 0;
            update();
          },
          { rootMargin: `-${(header?.offsetHeight ?? 0) + 1}px 0px 0px 0px` },
        )
      : new IntersectionObserver(() => {
          isPast = true;
          update();
        });
    const coverObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) seen.add(entry.target);
        else seen.delete(entry.target);
      }
      update();
    });

    planeObserver.observe(plane ?? document.body);
    document.querySelectorAll(COVERS).forEach((el) => coverObserver.observe(el));
    return () => {
      planeObserver.disconnect();
      coverObserver.disconnect();
    };
  }, [pathname]);

  return (
    <div className={isShown ? "mbar show" : "mbar"} id="mbar" data-print-hide="">
      <Link className="btn btn-blue" href={localePath(locale, "/free-training")}>
        {t(locale).cta.freeClass}
      </Link>
      <a className="btn btn-soft" href={dojo.phoneHref} aria-label={`${c.callLong} ${dojo.phone}`}>
        <Icon name="phone" />
      </a>
    </div>
  );
}
