import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { Photo } from "@/components/Media";
import { UpcomingSlots } from "@/components/UpcomingSlots";
import { WeekSchedule } from "@/components/WeekSchedule";
import { NewsCards } from "@/components/news/NewsCards";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { buttonClass } from "@/components/ui";
import { homeContent } from "@/content/home";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { audiences, instructor, offer, path, signUp } from "./copy";
import { ClassTimes, ContactLines, FORM_ANCHOR, KindKeys, PhoneLink } from "./parts";
import "./lab.css";

const d = t("bg");
const home = homeContent.bg;

/**
 * Concept 1, "Зала": the dojo as a place. One full-bleed photograph is the
 * whole first screen with a solid washi panel on it; long quiet plates
 * separate short blocks; few elements per screen, wide spacing.
 */
export function Concept1Hall() {
  return (
    <>
      {/* ---------- HERO: the photograph is the first screen, the offer sits on a solid panel ---------- */}
      <section className="pt-[var(--header-h)]">
        <div className="relative lg:h-[calc(100svh-var(--header-h))] lg:min-h-[38rem]">
          <div className="lab-hall-open relative aspect-[4/3] lg:absolute lg:inset-0 lg:aspect-auto">
            <div className="lab-hall-settle absolute inset-0">
              <Photo
                name="hero-throw-bw-1"
                fill
                priority
                sizes="100vw"
                alt="Хвърляне в айкидо пред калиграфията „Айкидо“ в залата на доджото"
                className="h-full w-full"
                imgClassName="object-[62%_50%]"
              />
            </div>
          </div>

          <div className="container-x lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0">
            <div className="lab-hall-panel pointer-events-auto bg-washi py-8 lg:max-w-[41rem] lg:rounded-t-[var(--radius-m)] lg:p-10">
              <p className="font-semibold text-ai">{offer.kicker}</p>
              <h1 className="mt-3 font-display text-[clamp(1.9rem,1.1rem+2.9vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-sumi">
                {offer.h1}
              </h1>
              <p className="mt-5 max-w-[34rem] text-lead text-ink-soft">{offer.sub}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-1">
                <Link href={FORM_ANCHOR} className={buttonClass("primary", "", "lg")}>
                  {d.cta.freeClass}
                </Link>
                <PhoneLink />
              </div>
              <div className="mt-8">
                <p className="mb-3 text-[0.8125rem] font-semibold text-ink-soft">{offer.slotsLabel}</p>
                <UpcomingSlots locale="bg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- ONE QUIET IDEA, THEN A PLATE ---------- */}
      <section className="pt-[calc(var(--section)*1.1)]" aria-labelledby="path">
        <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h2 id="path" className="text-h2">
              {path.title}
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.08}>
            <p className="text-lead text-ink-soft">{path.intro}</p>
            <p className="mt-5 text-lead text-ink-soft">{path.quote}</p>
          </Reveal>
        </div>
        <Reveal className="mt-[calc(var(--section)*0.8)]">
          <Photo
            name="dojo-hall-warm-2"
            alt="Празната зала на доджото, огряна от слънце през прозорците"
            sizes="100vw"
            className="aspect-[16/7] w-full"
            imgClassName="object-[50%_80%]"
          />
        </Reveal>
      </section>

      {/* ---------- SCHEDULE: a calm wide grid ---------- */}
      <section className="py-[calc(var(--section)*1.1)]" aria-labelledby="week">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-16">
            <h2 id="week" className="text-h2 lg:col-span-5">
              {home.scheduleTitle}
            </h2>
            <p className="max-w-[58ch] text-lead text-ink-soft lg:col-span-6 lg:col-start-7">{home.scheduleLead}</p>
          </div>
          <div className="mt-14">
            <WeekSchedule locale="bg" />
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href={FORM_ANCHOR} className={buttonClass("primary", "", "lg")}>
              {d.cta.freeClass}
            </Link>
            <Link href={localePath("bg", "/програма")} className="inline-flex min-h-11 items-center font-semibold text-ai underline-offset-4 hover:underline">
              {d.cta.seeSchedule}
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- YOUR FIRST CLASS: four steps in one horizontal row ---------- */}
      <section className="bg-white py-[calc(var(--section)*1.1)]" aria-labelledby="first">
        <div className="container-x">
          <h2 id="first" className="text-h2">
            {home.firstTitle}
          </h2>
          <p className="mt-5 max-w-[52ch] text-lead text-ink-soft">{home.firstLead}</p>
          <RevealGroup as="ol" className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
            {home.steps.map((step, i) => (
              <RevealItem key={step.title} className="border-t border-ink/25 pt-6">
                <span className="font-display text-[2.6rem] font-semibold leading-none text-ai tabular-nums">{i + 1}</span>
                <h3 className="mt-5 text-h3">{step.title}</h3>
                <p className="mt-3 text-ink-soft">{step.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ---------- PLATE, THEN WHO TRAINS ---------- */}
      {/* OWNER-CONFIRM: faces of adults and children in the line (dojo/photos.md: USE, OWNER-CONFIRM лица). */}
      <Reveal>
        <Photo
          name="adults-seiza-line"
          alt="Редица практикуващи в сейза в светлата зала на доджото"
          sizes="100vw"
          className="aspect-[16/7] w-full"
          imgClassName="object-[75%_55%]"
        />
      </Reveal>

      <section className="py-[calc(var(--section)*1.1)]" aria-labelledby="who">
        <div className="container-x">
          <h2 id="who" className="text-h2">
            Кой тренира при нас
          </h2>
          <RevealGroup className="mt-14 grid gap-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ink/15">
            {audiences.map((a) => (
              <RevealItem key={a.id} className="md:px-10 md:first:pl-0 md:last:pr-0">
                <KindKeys kinds={a.kinds} className="text-[0.95rem] font-semibold text-ink-soft" />
                <h3 className="mt-4 text-h3">{a.title}</h3>
                <p className="mt-3 text-ink-soft">{a.sentence}</p>
                <ClassTimes kinds={a.kinds} className="mt-5" />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ---------- INSTRUCTOR: one large photograph, a short text column ---------- */}
      <section className="bg-white py-[calc(var(--section)*1.1)]" aria-labelledby="sensei">
        <div className="container-x grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-8">
            <Photo
              name={instructor.photo.name}
              alt={instructor.photo.alt}
              sizes="(min-width: 1320px) 860px, (min-width: 1024px) 66vw, 100vw"
              className="aspect-[4/3] w-full rounded-[var(--radius-m)]"
              imgClassName="object-[45%_55%]"
            />
          </Reveal>
          <Reveal className="lg:col-span-4" delay={0.1}>
            <h2 id="sensei" className="text-h2">
              {instructor.name}
            </h2>
            <p className="mt-3 text-lg font-semibold text-ai">{instructor.rank}</p>
            {instructor.text.map((line) => (
              <p key={line} className="mt-5 text-ink-soft">
                {line}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- SIGN-UP: the indigo band ---------- */}
      <section id="zapishi-se" className="on-dark bg-ai py-[var(--section)] text-white" aria-labelledby="signup">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="signup" className="text-h2">
              {signUp.title}
            </h2>
            <p className="mt-5 text-lead text-white/85">{signUp.text}</p>
            <ContactLines className="mt-10 text-white/85" />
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
