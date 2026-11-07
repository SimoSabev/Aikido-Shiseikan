import { pageHeads } from "@/content/heads";
import type { Locale } from "@/lib/site";
import { PageHead } from "../v25/PageHead";

const TITLE = { bg: "Контакти", en: "Contacts" } as const;

/** /контакти (new, owner 2026-11-07). Phase 1 placeholder: the page head only; phase 2 ports concept 25 kontakti.html. */
export function ContactsPage({ locale }: { locale: Locale }) {
  return <PageHead locale={locale} title={TITLE[locale]} image={pageHeads.kontakti} crumbs={[{ label: TITLE[locale] }]} />;
}
