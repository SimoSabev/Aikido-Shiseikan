import Link from "next/link";
import { PageHero } from "./PageHero";
import { buttonClass } from "./ui";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

const photoAlt = {
  bg: "Детска група в просторната зала с големи прозорци",
  en: "A children’s group in the spacious hall with large windows",
} as const;

const callLead = { bg: "Или се обадете на", en: "Or call" } as const;

/** A kind, plain 404: say what happened, offer home, the schedule, the phone and the one button. */
export function NotFoundView({ locale }: { locale: Locale }) {
  const d = t(locale);
  const linkClass = "inline-flex min-h-11 items-center font-semibold text-ai underline underline-offset-4";

  return (
    <PageHero photo="kids-class-hall" alt={photoAlt[locale]} focus="object-[60%_60%]" title={d.notFound.title} lead={d.notFound.body}>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2">
        <Link href={localePath(locale, "/free-training")} className={buttonClass("primary", "", "lg")}>
          {d.cta.freeClass}
        </Link>
        <Link href={localePath(locale, "/")} className={linkClass}>
          {d.notFound.home}
        </Link>
        <Link href={localePath(locale, "/програма")} className={linkClass}>
          {d.cta.seeSchedule}
        </Link>
      </div>
      <p className="mt-6 text-ink-soft">
        {callLead[locale]}{" "}
        <a href={dojo.phoneHref} className="inline-block whitespace-nowrap py-2 font-semibold text-ai underline underline-offset-4">
          {dojo.phone}
        </a>
      </p>
    </PageHero>
  );
}
