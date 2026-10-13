import Link from "next/link";
import { buttonClass } from "./ui";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

type Props = { locale: Locale };

export function NotFoundView({ locale }: Props) {
  const d = t(locale);
  return (
    <section className="relative isolate grid min-h-[80svh] place-items-center overflow-hidden px-4 pt-[var(--header-h)] text-center">
      <div>
        <p className="eyebrow justify-center">404</p>
        <h1 className="mt-6 text-h1">{d.notFound.title}</h1>
        <p className="mx-auto mt-5 max-w-md text-lead text-ink-soft">{d.notFound.body}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href={localePath(locale, "/")} className={buttonClass("primary")}>{d.notFound.home}</Link>
          <Link href={localePath(locale, "/програма")} className={buttonClass("ghost")}>{d.cta.seeSchedule}</Link>
        </div>
      </div>
    </section>
  );
}
