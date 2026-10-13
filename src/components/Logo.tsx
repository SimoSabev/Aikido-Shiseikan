import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import mark from "../../public/media/brand/mark.png";
import wordmark from "../../public/media/brand/wordmark.png";
import wordmarkLight from "../../public/media/brand/wordmark-light.png";

type Props = {
  locale: Locale;
  /** On dark grounds the "AIKIDO DOJO" line switches from deep blue to white. */
  isInverted?: boolean;
};

/**
 * The dojo's own lockup: wave mark + the original "SHISEIKAN / AIKIDO DOJO"
 * wordmark, cut from the Wix logo file so text and typeface match exactly.
 */
export function Logo({ locale, isInverted = false }: Props) {
  return (
    <Link
      href={localePath(locale, "/")}
      className="group flex min-w-0 items-center gap-2 min-[360px]:gap-2.5"
      aria-label={locale === "bg" ? "Шисейкан Айкидо Доджо, начало" : "Shiseikan Aikido Dojo, home"}
    >
      <Image
        src={mark}
        alt=""
        width={46}
        height={45}
        className="h-[40px] w-auto flex-none transition-transform duration-500 ease-[var(--ease-out)] group-hover:-rotate-12 min-[360px]:h-[46px]"
      />
      <Image src={isInverted ? wordmarkLight : wordmark} alt="" width={134} height={38} className="h-[32px] w-auto min-[360px]:h-[38px]" />
    </Link>
  );
}
