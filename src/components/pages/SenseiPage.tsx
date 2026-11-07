import { pageHeads } from "@/content/heads";
import type { Locale } from "@/lib/site";
import { PageHead } from "../v25/PageHead";

const TITLE = { bg: "Сенсей и доджо", en: "Sensei and dojo" } as const;

/** /сенсей (new, owner 2026-11-07). Phase 1 placeholder: the page head only; phase 2 ports concept 25 sensei.html. */
export function SenseiPage({ locale }: { locale: Locale }) {
  return <PageHead locale={locale} title={TITLE[locale]} image={pageHeads.sensei} crumbs={[{ label: TITLE[locale] }]} hasFlowingWater />;
}
