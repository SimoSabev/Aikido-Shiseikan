import Image from "next/image";
import { contactsCopy } from "@/content/contacts";
import { partners } from "@/content/partners";
import type { Locale } from "@/lib/site";

/** The companies that support the dojo (concept 25 `.prt`): their logos in their own colours, all at one height. */
export function Supporters({ locale }: { locale: Locale }) {
  const c = contactsCopy[locale];
  return (
    <section className="sec bl paper prt" aria-labelledby="h-prt">
      <div className="sh">
        <h2 id="h-prt">{c.partnersTitle}</h2>
        <p className="side muted">{c.partnersSide}</p>
      </div>
      <div className="logos rv">
        {partners.map((p) => (
          <a key={p.logo} href={p.href} target="_blank" rel="noopener noreferrer sponsored">
            <Image src={`/media/partners/${p.logo}.png`} width={p.width} height={p.height} sizes="104px" alt={`${p.name}${c.newWindow}`} />
          </a>
        ))}
      </div>
    </section>
  );
}
