import Image from "next/image";
import Link from "next/link";
import { shellCopy } from "@/content/navigation";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { LangLink } from "./v25/LangLink";
import { NavLinks } from "./v25/NavLinks";

/**
 * The footer, the same on every page (concept 25 `.foot`): the logo, the address and the two ways
 * to reach the dojo, every page, the members' login, privacy and the other language, the AWA line.
 */
export function Footer({ locale }: { locale: Locale }) {
  const c = shellCopy[locale];
  const name = locale === "bg" ? dojo.name : dojo.nameEn;
  const addr = dojo.address[locale];

  return (
    <footer className="foot bl">
      <Link className="f-logo" href={localePath(locale, "/")} aria-label={c.homeLabel}>
        <Image src="/media/v25/brand/logo-full-240.webp" width={240} height={269} alt={name} />
      </Link>
      <div className="f-c">
        <p className="f-h">{name}</p>
        <p>{`${addr.street}, ${addr.city}`}</p>
        <p>
          <a href={dojo.phoneHref}>{dojo.phone}</a>
          <br />
          <a href={`mailto:${dojo.email}`}>{dojo.email}</a>
        </p>
      </div>
      <nav className="f-n" aria-label={c.pagesLabel}>
        <NavLinks locale={locale} items={c.all} />
      </nav>
      <div className="f-o">
        <Link href={localePath(locale, "/членове")}>{c.members}</Link>
        <Link href={localePath(locale, "/privacy-policy")}>{c.privacy}</Link>
        <LangLink locale={locale} />
      </div>
      <p className="f-b">{c.awa}</p>
    </footer>
  );
}
