import Link from "next/link";
import { NewsCards } from "@/components/news/NewsCards";
import { buttonClass } from "@/components/ui";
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
 * Home, concept "hall": the photograph and the offer, then one schedule, the
 * first class in four steps, the dojo's own words, the instructor, questions,
 * the sign-up band, news and the gallery.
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

      <section className="py-[var(--section)]" aria-labelledby="news">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="news" className="text-h2">
              {homeContent[locale].newsTitle}
            </h2>
            <Link href={localePath(locale, "/новини")} className={buttonClass("ghost")}>
              {d.cta.allNews}
            </Link>
          </div>
          <div className="mt-12">
            <NewsCards locale={locale} limit={3} />
          </div>
        </div>
      </section>

      <Gallery locale={locale} />
    </>
  );
}
