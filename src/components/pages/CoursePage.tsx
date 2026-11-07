import Image from "next/image";
import { coursePageCopy } from "@/content/course-page";
import { pageHeads } from "@/content/heads";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";
import { HomeStart } from "@/components/home/HomeStart";
import { Go } from "@/components/v25/Go";
import { PageHead } from "@/components/v25/PageHead";

/**
 * Курс за начинаещи, design v25 (concept 25 kurs): the head with the sign-up, what the course
 * teaches beside a real photograph, then the same four steps of how you start as on the landing.
 * No dates and no price (OWNER-CONFIRM Q6, see src/content/course-page.ts).
 */
export function CoursePage({ locale }: { locale: Locale }) {
  const c = coursePageCopy[locale];

  return (
    <>
      <PageHead
        locale={locale}
        title={c.title}
        image={pageHeads.kurs}
        crumbs={[{ label: c.title }]}
        lead={c.lead}
        go={<Go locale={locale} className="hf" />}
      />

      <section className="sec bl split" aria-labelledby="h-learn">
        <figure className="ph">
          <Image
            src={c.photo.src}
            width={c.photo.width}
            height={c.photo.height}
            alt={c.photo.alt}
            sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 900px) calc(100vw - 80px), 620px"
            style={{ objectPosition: c.photo.position }}
          />
        </figure>
        <div className="tx rvl">
          <h2 id="h-learn">{c.learnTitle}</h2>
          <ul className="pts">
            {c.learn.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>{c.after}</p>
          <p className="hl">
            <b>{c.datesLabel}</b> {c.datesText} <a href={dojo.phoneHref}>{dojo.phone}</a>.
          </p>
        </div>
      </section>

      <HomeStart locale={locale} />
    </>
  );
}
