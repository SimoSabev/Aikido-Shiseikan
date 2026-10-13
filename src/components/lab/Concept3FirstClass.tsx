import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { Photo } from "@/components/Media";
import { WeekSchedule } from "@/components/WeekSchedule";
import { NewsCards } from "@/components/news/NewsCards";
import { Reveal } from "@/components/motion/Reveal";
import { buttonClass } from "@/components/ui";
import { homeContent } from "@/content/home";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { audiences, instructor, offer, signUp } from "./copy";
import { FirstClassStory } from "./FirstClassStory";
import { ClassTimes, ContactLines, FORM_ANCHOR, KindKeys, PhoneLink } from "./parts";
import "./lab.css";

const d = t("bg");
const home = homeContent.bg;

/**
 * Concept 3, "Първата тренировка": the page answers "what will happen to me?".
 * A short photo hero, then a six-step storyline with a sticky left column that
 * keeps the button with the reader, then the week, the teacher and the form.
 */
export function Concept3FirstClass() {
  return (
    <>
      {/* ---------- SHORT HERO: text left, the photograph bleeds off the right edge ---------- */}
      <section className="pt-[var(--header-h)]">
        <div className="grid lg:grid-cols-12">
          <div className="relative aspect-[5/4] lg:order-2 lg:col-span-7 lg:aspect-auto lg:min-h-[34rem]">
            <div className="absolute inset-0">
              <Photo
                name="throw-bw-6"
                fill
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                alt="Хвърляне в айкидо пред калиграфията „Айкидо“, двама практикуващи в залата"
                className="h-full w-full"
                imgClassName="object-[50%_55%]"
              />
            </div>
          </div>
          <div className="container-x lg:order-1 lg:col-span-5 lg:max-w-none lg:self-center lg:py-16 lg:pl-[max(var(--gutter),calc((100vw-1320px)/2+var(--gutter)))] lg:pr-12">
            <div className="py-10 lg:py-0">
              <p className="font-semibold text-ai">{offer.kicker}</p>
              <h1 className="mt-4 font-display text-[clamp(1.9rem,1.1rem+2.6vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.035em]">{offer.h1}</h1>
              <p className="mt-5 max-w-[30rem] text-lead text-ink-soft">{offer.sub}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-1">
                <Link href={FORM_ANCHOR} className={buttonClass("primary", "", "lg")}>
                  {d.cta.freeClass}
                </Link>
                <PhoneLink />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- THE STORY ---------- */}
      <section className="pt-[calc(var(--section)*0.9)]" aria-labelledby="story">
        <div className="container-x">
          <h2 id="story" className="max-w-[18ch] text-h2">
            {home.firstTitle}
          </h2>
          <p className="mt-5 max-w-[52ch] text-lead text-ink-soft">{home.firstLead}</p>
        </div>
        <div className="mt-12">
          <FirstClassStory />
        </div>
      </section>

      {/* ---------- WHICH GROUP ---------- */}
      <section className="border-t border-ink/15 py-[var(--section)]" aria-labelledby="who">
        <div className="container-x">
          <h2 id="who" className="text-h2">
            Коя група е за вас
          </h2>
          <ul className="mt-12 divide-y divide-ink/12 border-y border-ink/12">
            {audiences.map((a) => (
              <li key={a.id} className="grid gap-4 py-8 md:grid-cols-12 md:gap-10">
                <div className="md:col-span-3">
                  <KindKeys kinds={a.kinds} className="text-[0.95rem] font-semibold text-ink-soft" />
                  <h3 className="mt-2 text-h3">{a.title}</h3>
                </div>
                <p className="max-w-[44ch] text-ink-soft md:col-span-4">{a.sentence}</p>
                <ClassTimes kinds={a.kinds} className="md:col-span-5" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- THE WEEK ---------- */}
      <section className="bg-white py-[var(--section)]" aria-labelledby="week">
        <div className="container-x">
          <h2 id="week" className="text-h2">
            {home.scheduleTitle}
          </h2>
          <p className="mt-5 max-w-[58ch] text-lead text-ink-soft">{home.scheduleLead}</p>
          <div className="mt-12">
            <WeekSchedule locale="bg" />
          </div>
        </div>
      </section>

      {/* ---------- INSTRUCTOR ---------- */}
      <section className="py-[var(--section)]" aria-labelledby="sensei">
        <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Photo
              name={instructor.photo.name}
              alt={instructor.photo.alt}
              sizes="(min-width: 1320px) 520px, (min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/3] w-full rounded-[var(--radius-m)]"
              imgClassName="object-[45%_55%]"
            />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 id="sensei" className="text-h2">
              {instructor.name}
            </h2>
            <p className="mt-3 text-lg font-semibold text-ai">{instructor.rank}</p>
            {instructor.text.map((line) => (
              <p key={line} className="mt-5 max-w-[56ch] text-lead text-ink-soft">
                {line}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- THE END OF THE STORY: ready? ---------- */}
      <section id="zapishi-se" className="bg-mist/45 py-[var(--section)]" aria-labelledby="signup">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="signup" className="text-h2">
              {signUp.title}
            </h2>
            <p className="mt-5 text-lead text-ink-soft">{signUp.text}</p>
            <ContactLines className="mt-10 text-ink-soft" />
          </div>
          <div className="lg:col-span-7">
            <LeadForm locale="bg" kind="free-training" />
          </div>
        </div>
      </section>

      {/* ---------- NEWS ---------- */}
      <section className="py-[var(--section)]" aria-labelledby="news">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="news" className="text-h2">
              {home.newsTitle}
            </h2>
            <Link href={localePath("bg", "/новини")} className={buttonClass("ghost")}>
              {d.cta.allNews}
            </Link>
          </div>
          <div className="mt-12">
            <NewsCards locale="bg" limit={3} />
          </div>
        </div>
      </section>
    </>
  );
}
