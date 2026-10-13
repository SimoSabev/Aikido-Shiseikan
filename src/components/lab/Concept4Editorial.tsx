import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { Photo } from "@/components/Media";
import { Reveal } from "@/components/motion/Reveal";
import { buttonClass } from "@/components/ui";
import { homeContent } from "@/content/home";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { audiences, instructor, offer, path, signUp } from "./copy";
import { EditorialSchedule } from "./EditorialSchedule";
import { NewsList } from "./NewsList";
import { ClassTimes, ContactLines, FORM_ANCHOR, KindKeys, PhoneLink } from "./parts";
import "./lab.css";

// avoid-ai-design-ignore-file: SD5 (every headline line gets the same masked span for the rise; no word is accented)

const d = t("bg");
const steps = homeContent.bg.steps;

type SectionProps = {
  n: string;
  id: string;
  title: string;
  /** Column span of the content on lg (the numeral takes 2, the content starts at column 3). */
  span?: string;
  children: ReactNode;
};

/** A numbered section: the numeral and title hang in the left margin, the content sits on the grid. */
function Numbered({ n, id, title, span = "lg:col-span-10", children }: SectionProps) {
  return (
    <section className="border-t-2 border-ink py-[var(--section)]" aria-labelledby={id}>
      <div className="container-x grid gap-x-[var(--gutter)] gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-2">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <span className="block font-display text-[clamp(3.6rem,2rem+5.5vw,8rem)] font-semibold leading-[0.85] tracking-[-0.05em] text-ai">{n}</span>
            <h2 id={id} className="mt-4 text-h3">
              {title}
            </h2>
          </div>
        </div>
        <div className={span}>{children}</div>
      </div>
    </section>
  );
}

/**
 * Concept 4, "Редакция": a magazine. An oversized headline hangs off the left
 * of the 12-column grid, a tall portrait is offset right and overlaps the next
 * section, numbered sections, hairline rules, one pull quote, a typographic
 * week, few colours.
 */
export function Concept4Editorial() {
  return (
    <>
      {/* ---------- OPENING: the headline bleeds off the grid, the portrait hangs over section 1 ---------- */}
      <section className="relative z-10 pt-[calc(var(--header-h)+2rem)] lg:pt-[calc(var(--header-h)+4rem)]">
        <div className="container-x grid gap-x-[var(--gutter)] gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-semibold text-ai">{offer.kicker}</p>
            <h1 className="mt-5 font-display text-[clamp(2.3rem,0.4rem+6vw,5.8rem)] font-semibold leading-[0.92] tracking-[-0.05em] lg:-ml-[calc(var(--gutter)*0.7)]">
              {offer.h1Lines.map((line, i) => (
                <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.16em]">
                  <span className="hero-line block" style={{ "--i": i } as CSSProperties}>
                    {line}
                  </span>
                </span>
              ))}
            </h1>
            <div className="mt-10 max-w-[30rem]">
              <p className="text-lead text-ink-soft">{offer.sub}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-1">
                <Link href={FORM_ANCHOR} className={buttonClass("primary", "", "lg")}>
                  {d.cta.freeClass}
                </Link>
                <PhoneLink />
              </div>
            </div>
          </div>

          <div className="lab-ed-uncover relative z-20 mx-auto w-full max-w-[28rem] lg:col-span-5 lg:col-start-8 lg:-mb-60 lg:mt-4 lg:max-w-none">
            <Photo
              name="hero-throw-bw-2"
              fill
              priority
              sizes="(min-width: 1320px) 520px, (min-width: 1024px) 42vw, 90vw"
              alt="Черно-бяло хвърляне в айкидо: партньорът е във въздуха пред калиграфията"
              className="aspect-[2/3] w-full"
              imgClassName="object-[48%_55%]"
            />
          </div>
        </div>
      </section>

      {/* ---------- 1: the week as a typographic list ---------- */}
      <Numbered n="1" id="week" title="Програма" span="lg:col-span-6">
        <EditorialSchedule />
        <Link href={localePath("bg", "/програма")} className="mt-6 inline-flex min-h-11 items-center font-semibold text-ai underline-offset-4 hover:underline">
          {d.cta.seeSchedule}
        </Link>
      </Numbered>

      {/* ---------- 2: the first class ---------- */}
      <Numbered n="2" id="first" title="Първата тренировка">
        <div className="grid gap-12 lg:grid-cols-9 lg:gap-16">
          <dl className="lg:col-span-5">
            {steps.map((step) => (
              <div key={step.title} className="border-t border-ink/25 py-6 first:border-t-0 first:pt-0">
                <dt className="font-display text-h3">{step.title}</dt>
                <dd className="mt-2 max-w-[48ch] text-ink-soft">{step.text}</dd>
              </div>
            ))}
          </dl>
          <Reveal className="lg:col-span-4 lg:-mr-[var(--gutter)] lg:mt-24">
            <Photo
              name="adults-hakama-throw"
              alt="Мъж в хакама хвърля партньор на светлото татами пред оранжевата завеса"
              sizes="(min-width: 1024px) 34vw, 100vw"
              className="aspect-[4/5] w-full"
              imgClassName="object-[30%_50%]"
            />
          </Reveal>
        </div>
      </Numbered>

      {/* ---------- 3: the dojo's own philosophy as a pull quote ---------- */}
      <Numbered n="3" id="path" title={path.title}>
        <Reveal>
          <blockquote className="border-l-2 border-ai pl-6 lg:pl-10">
            <p className="font-display text-[clamp(1.35rem,0.9rem+1.9vw,2.7rem)] font-medium leading-[1.2] tracking-[-0.02em]">{path.quote}</p>
            <footer className="mt-6 text-ink-soft">{path.intro}</footer>
          </blockquote>
        </Reveal>
        <Reveal className="mt-12 lg:-mr-[var(--gutter)] lg:ml-[18%]">
          <Photo
            name="dojo-hall-warm-2"
            alt="Празната зала на доджото, огряна от слънце през прозорците"
            sizes="(min-width: 1320px) 900px, 90vw"
            className="aspect-[16/8] w-full"
            imgClassName="object-[50%_80%]"
          />
        </Reveal>
      </Numbered>

      {/* ---------- 4: who trains ---------- */}
      <Numbered n="4" id="who" title="Кой тренира">
        <ul className="border-t border-ink/25">
          {audiences.map((a) => (
            <li key={a.id} className="grid gap-4 border-b border-ink/25 py-8 lg:grid-cols-9 lg:gap-10">
              <h3 className="font-display text-[clamp(1.8rem,1.2rem+2.4vw,3.6rem)] font-semibold leading-none tracking-[-0.04em] lg:col-span-4">{a.title}</h3>
              <div className="lg:col-span-5">
                <KindKeys kinds={a.kinds} className="text-[0.95rem] font-semibold text-ink-soft" />
                <p className="mt-2 max-w-[44ch] text-ink-soft">{a.sentence}</p>
                <ClassTimes kinds={a.kinds} className="mt-3" />
              </div>
            </li>
          ))}
        </ul>
      </Numbered>

      {/* ---------- 5: the teacher, one long column ---------- */}
      <Numbered n="5" id="sensei" title={instructor.name} span="lg:col-span-7">
        <Reveal>
          <Photo
            name={instructor.photo.name}
            alt={instructor.photo.alt}
            sizes="(min-width: 1320px) 700px, (min-width: 1024px) 55vw, 100vw"
            className="aspect-[4/5] w-full"
            imgClassName="object-[44%_58%]"
          />
        </Reveal>
        <p className="mt-8 text-lg font-semibold text-ai">{instructor.rank}</p>
        {instructor.text.map((line) => (
          <p key={line} className="mt-4 max-w-[56ch] text-lead text-ink-soft">
            {line}
          </p>
        ))}
      </Numbered>

      {/* ---------- 6: sign-up, an inset panel ---------- */}
      <Numbered n="6" id="zapishi-se" title="Запишете се">
        <div className="bg-mist/45 p-6 sm:p-10 lg:p-14">
          <h3 className="font-display text-h2">{signUp.title}</h3>
          <p className="mt-4 max-w-[48ch] text-lead text-ink-soft">{signUp.text}</p>
          <div className="mt-10">
            <LeadForm locale="bg" kind="free-training" />
          </div>
          <ContactLines className="mt-8 text-ink-soft" />
        </div>
      </Numbered>

      {/* ---------- 7: news ---------- */}
      <Numbered n="7" id="news" title={homeContent.bg.newsTitle}>
        <NewsList />
        <Link href={localePath("bg", "/новини")} className="mt-6 inline-flex min-h-11 items-center font-semibold text-ai underline-offset-4 hover:underline">
          {d.cta.allNews}
        </Link>
      </Numbered>
    </>
  );
}
