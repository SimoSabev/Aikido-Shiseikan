import { ChapterHead } from "@/components/ChapterHead";
import { TextLink } from "@/components/TextLink";
import { NewsRows } from "@/components/news/NewsRows";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { FaqSection } from "./FaqSection";
import { FirstClassSteps } from "./FirstClassSteps";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { Instructor } from "./Instructor";
import { PathStatement } from "./PathStatement";
import { ScheduleSection } from "./ScheduleSection";
import { SignUpBand } from "./SignUpBand";

/**
 * Home, design v2 "paper, ink, seal": the sheet and the photograph, then the printed week, the
 * first class on a deeper paper, the dojo's own words alone on the page, the instructor, questions,
 * the sign-up, the news as a ruled list and the gallery. Every section has its own composition.
 */
export function HomePage({ locale }: { locale: Locale }) {
  const d = t(locale);

  return (
    <>
      <Hero locale={locale} />
      <ScheduleSection locale={locale} />
      <FirstClassSteps locale={locale} />
      <PathStatement locale={locale} />
      <Instructor locale={locale} />
      <FaqSection locale={locale} />
      <SignUpBand locale={locale} />

      <section className="pb-[var(--tight)] pt-[var(--major)]" aria-labelledby="news">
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
