import type { ReactNode } from "react";
import { TextLink } from "./TextLink";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";

type Props = {
  locale: Locale;
  /** An optional plain sentence before the link ("The first class is free"). */
  children?: ReactNode;
};

/**
 * The one call to action an inner page may carry, as the last thing on it: a ruled line with a
 * text link. The filled button lives only in the header, the hero, the forms and the mobile bar.
 */
export function FreeClassLink({ locale, children }: Props) {
  const d = t(locale);

  return (
    <section className="pb-[var(--major)] pt-[var(--tight)]" data-print-hide="">
      <div className="container-x">
        <div className="flex flex-col gap-x-10 gap-y-1 border-t border-sumi pt-5 sm:flex-row sm:items-center sm:justify-between">
          {children && <p className="max-w-[44ch] text-lead">{children}</p>}
          <TextLink href={localePath(locale, "/free-training")} className="text-[1.125rem]">
            {d.cta.freeClass}
          </TextLink>
        </div>
      </div>
    </section>
  );
}
