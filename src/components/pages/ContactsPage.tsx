import { contactsCopy } from "@/content/contacts";
import { pageHeads } from "@/content/heads";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";
import { addressLines, HallSection } from "../contacts/HallSection";
import { SocialLinks } from "../Footer";
import { Supporters } from "../contacts/Supporters";
import { Icon } from "../v25/Icon";
import { PageHead } from "../v25/PageHead";

/**
 * /контакти (concept 25 kontakti.html): the page head with the address, the phone and the dojo's
 * Facebook group and Instagram (the Wix site linked both), the hall, the supporters.
 */
export function ContactsPage({ locale }: { locale: Locale }) {
  const c = contactsCopy[locale];
  const facts = (
    <>
      <li>
        <Icon name="pin" />
        <span>{addressLines(locale).join(", ")}</span>
      </li>
      <li>
        <Icon name="phone" />
        <span>
          <a href={dojo.phoneHref}>{dojo.phone}</a>
        </span>
      </li>
      <li className="hf-soc">
        <SocialLinks locale={locale} />
      </li>
    </>
  );

  return (
    <>
      <PageHead locale={locale} title={c.title} image={pageHeads.kontakti} crumbs={[{ label: c.title }]} lead={c.lead} facts={facts} />
      <HallSection locale={locale} />
      <Supporters locale={locale} />
    </>
  );
}
