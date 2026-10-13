"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "@phosphor-icons/react/dist/ssr";
import { buttonClass } from "./ui";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

/** Pages that already are the sign-up form: the bar would only cover it. */
const FORM_PAGES = /\/(free-training|курс)\/?$/;

// avoid-ai-design-ignore-file: K3 (blur only on the fixed mobile action bar over content)
/** Phones: a calm, always-available call + sign-up bar (replaces the Wix load-time popup). */
export function MobileActionBar({ locale }: { locale: Locale }) {
  const d = t(locale);
  const pathname = usePathname();
  if (FORM_PAGES.test(decodeURI(pathname))) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/8 bg-paper/90 px-3 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] backdrop-blur-xl sm:hidden">
      <div className="flex gap-2">
        <a href={dojo.phoneHref} className={buttonClass("ghost", "flex-none px-5")} aria-label={d.cta.call}>
          <Phone size={20} weight="regular" aria-hidden />
        </a>
        <Link href={localePath(locale, "/free-training")} className={buttonClass("primary", "min-w-0 flex-1 text-center leading-tight")}>
          {d.cta.freeClass}
        </Link>
      </div>
    </div>
  );
}
