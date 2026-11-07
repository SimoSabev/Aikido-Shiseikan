import type { Locale } from "@/lib/site";
import { HomeBand } from "./HomeBand";
import { HomeGroups } from "./HomeGroups";
import { HomeHero } from "./HomeHero";
import { HomeStart } from "./HomeStart";
import { HomeTeasers } from "./HomeTeasers";
import { HomeWeek } from "./HomeWeek";

/**
 * Home, design v25 „Плоскости в движение“ (owner, 2026-11-07; concept 25): the first screen on
 * the photograph, the week, the groups, how you start, the teasers, and the band at the end.
 */
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <HomeHero locale={locale} />
      <HomeWeek locale={locale} />
      <HomeGroups locale={locale} />
      <HomeStart locale={locale} />
      <HomeTeasers locale={locale} />
      <HomeBand locale={locale} />
    </>
  );
}
