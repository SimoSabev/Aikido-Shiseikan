import { ChapterHead } from "@/components/ChapterHead";
import { TextLink } from "@/components/TextLink";
import { NewsRows } from "@/components/news/NewsRows";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { AikidoSection } from "./AikidoSection";
import { FaqSection } from "./FaqSection";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { Instructor } from "./Instructor";
import { NextStrip } from "./NextStrip";
import { ScheduleSection } from "./ScheduleSection";
import { SignUpBand } from "./SignUpBand";

/**
 * Home, redesign v3 "Поклон": the headline with the teacher's name and the bow line, the next
 * classes, aikido in the dojo's own words beside who trains, the week as an agenda, the teacher,
 * questions, the sign-up with what happens next, the news as a ruled list and the photographs.
 * Neighbouring sections never share a composition.
 */
export function HomePage({ locale }: { locale: Locale }) {
  const d = t(locale);

  return (
    <>
      <Hero locale={locale} />
      <NextStrip locale={locale} />
      <AikidoSection locale={locale} />
      <ScheduleSection locale={locale} />
      <Instructor locale={locale} />
      <FaqSection locale={locale} />
      <SignUpBand locale={locale} />

      <section className="pt-[var(--section)]" aria-labelledby="news">
        <div className="container-x">
          <ChapterHead id="news" title={homeContent[locale].newsTitle} />
          <div className="mt-[var(--s-7)]">
            <NewsRows locale={locale} limit={3} />
          </div>
          <TextLink href={localePath(locale, "/новини")} className="mt-4">
            {d.cta.allNews}
          </TextLink>
        </div>
      </section>

      <Gallery locale={locale} />
    </>
  );
}
