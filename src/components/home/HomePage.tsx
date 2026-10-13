import Image from "next/image";
import Link from "next/link";
import { Photo } from "@/components/Media";
import { LeadForm } from "@/components/LeadForm";
import { WeekSchedule, kindStyle } from "@/components/WeekSchedule";
import { NewsCards } from "@/components/news/NewsCards";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { buttonClass } from "@/components/ui";
import { homeContent } from "@/content/home";
import type { ClassKind } from "@/content/schedule";
import type { PhotoKey } from "@/content/photos";
import { photos } from "@/content/photos";
import type { Locale } from "@/lib/site";
import { dojo, localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import { Hero } from "./Hero";

type Props = { locale: Locale };

/** Timetable colour each group card is keyed to. */
const groupKind: ClassKind[] = ["kids", "adults"];

const gallery: { name: PhotoKey; alt: { bg: string; en: string }; span: string; sizes: string }[] = [
  { name: "seminar-group-2", alt: { bg: "Групова снимка от семинар с ученици и инструктори", en: "Group photo from a seminar with students and instructors" }, span: "col-span-2 row-span-2 md:col-span-6", sizes: "(min-width: 768px) 50vw, 100vw" },
  { name: "kids-class-hall", alt: { bg: "Детска тренировка в залата на доджото", en: "A children's class in the dojo hall" }, span: "md:col-span-3", sizes: "(min-width: 768px) 25vw, 50vw" },
  { name: "adults-throw-1", alt: { bg: "Хвърляне по двойки на тренировка за възрастни", en: "Partner throw in an adults class" }, span: "md:col-span-3", sizes: "(min-width: 768px) 25vw, 50vw" },
  { name: "kids-parents-group", alt: { bg: "Деца и родители на съвместна тренировка", en: "Children and parents at a joint class" }, span: "md:col-span-3", sizes: "(min-width: 768px) 25vw, 50vw" },
  { name: "adults-practice-3", alt: { bg: "Тренировка по двойки на татамито", en: "Partner practice on the mat" }, span: "md:col-span-3", sizes: "(min-width: 768px) 25vw, 50vw" },
];

const heroCopy = {
  bg: {
    kicker: "Шисейкан Айкидо Доджо, Варна",
    lines: ["Първата", "тренировка", "е безплатна"],
    sub: "Без опит, с удобен спортен екип. Деца и възрастни тренират със Сенсей Тодор Гетов, VI дан Айкикай.",
  },
  en: {
    kicker: "Shiseikan Aikido Dojo, Varna",
    lines: ["Your first", "class", "is free"],
    sub: "No experience needed, just comfortable sportswear. Children and adults train with Sensei Todor Getov, 6th Dan Aikikai.",
  },
} as const;

export function HomePage({ locale }: Props) {
  const c = homeContent[locale];
  const d = t(locale);
  const h = heroCopy[locale];
  const [beginners, ...groups] = c.doors;

  return (
    <>
      <Hero
        locale={locale}
        kicker={h.kicker}
        lines={h.lines}
        sub={h.sub}
        photo={{
          src: photos["throw-bw-3"].src,
          alt: locale === "bg" ? "Сенсей изпълнява хвърляне пред калиграфията „Айкидо“ в доджото" : "Sensei performing a throw in front of the Aikido calligraphy in the dojo",
        }}
      />

      {/* ---------- SCHEDULE: light and readable ---------- */}
      <section className="py-[var(--section)]" aria-labelledby="schedule">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 id="schedule" className="text-h2">
                {c.scheduleTitle}
              </h2>
              <p className="mt-5 max-w-[58ch] text-lead text-ink-soft">{c.scheduleLead}</p>
            </div>
            <Link href={localePath(locale, "/програма")} className={buttonClass("ghost")}>
              {d.cta.seeSchedule}
            </Link>
          </div>
          <div className="mt-12">
            <WeekSchedule locale={locale} />
          </div>
        </div>
      </section>

      {/* ---------- WHAT WE OFFER: beginners first and largest, groups keyed to timetable colours ---------- */}
      <section className="bg-white py-[var(--section)]" aria-labelledby="offer">
        <div className="container-x">
          <h2 id="offer" className="text-h2">
            {c.offerTitle}
          </h2>
          <p className="mt-5 max-w-[58ch] text-lead text-ink-soft">{c.offerText}</p>

          <RevealGroup className="mt-12 grid gap-3 md:grid-cols-12 md:grid-rows-2">
            <RevealItem className="md:col-span-7 md:row-span-2">
              <Link
                href={localePath(locale, beginners.href)}
                className="group relative flex h-full min-h-[26rem] flex-col justify-end overflow-hidden rounded-[var(--radius-m)] text-white"
              >
                <Image
                  src={photos[beginners.photo].src}
                  alt={beginners.alt}
                  fill
                  quality={85}
                  sizes="(min-width: 768px) 58vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                />
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-sumi/90 via-sumi/55 to-transparent" />
                <div className="relative p-7 sm:p-9">
                  <h3 className="font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] font-medium leading-tight">{beginners.title}</h3>
                  <p className="mt-3 max-w-md text-white/85">{beginners.text}</p>
                  <span className={buttonClass("light", "mt-6 group-hover:bg-mist")}>{d.nav.course}</span>
                </div>
              </Link>
            </RevealItem>

            {groups.map((door, i) => {
              const kind = groupKind[i];
              return (
                <RevealItem key={door.title} className="md:col-span-5">
                  <Link
                    href={localePath(locale, door.href)}
                    className="group grid h-full grid-cols-[36%_1fr] overflow-hidden rounded-[var(--radius-m)] bg-washi ring-1 ring-ink/6 transition-colors duration-200 hover:bg-washi-2"
                  >
                    <Photo
                      name={door.photo}
                      alt={door.alt}
                      sizes="(min-width: 768px) 16vw, 36vw"
                      className="h-full min-h-44"
                      imgClassName={`transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03] ${door.focus ?? ""}`}
                    />
                    <div className="flex flex-col p-5 sm:p-6">
                      <span className="flex items-center gap-2 text-sm font-semibold text-ink-soft">
                        <span className={`h-3.5 w-3.5 flex-none rounded-[2px] ${kindStyle[kind].dot}`} aria-hidden />
                        {d.kinds[kind].hint}
                      </span>
                      <h3 className="mt-3 text-h3">{door.title}</h3>
                      <p className="mt-2 flex-1 text-[0.98rem] text-ink-soft">{door.text}</p>
                      <span className="mt-4 text-[0.95rem] font-semibold text-ai underline-offset-4 group-hover:underline">{d.cta.seeSchedule}</span>
                    </div>
                  </Link>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      {/* ---------- BEGINNERS: the brand-indigo band that owns the sign-up ---------- */}
      <section id="zapishi-se" className="on-dark relative overflow-hidden bg-ai py-[var(--section)] text-white" aria-labelledby="first">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="first" className="text-h2">
              {c.finalTitle}
            </h2>
            <p className="mt-5 text-lead text-white/85">{c.finalText}</p>

            <RevealGroup as="ol" className="mt-10 space-y-6">
              {c.steps.map((step, i) => (
                <RevealItem key={step.title} className="flex gap-4">
                  <span className="w-7 flex-none font-display text-2xl font-semibold leading-none text-sora tabular-nums">{i + 1}</span>
                  <div>
                    <h3 className="text-[1.05rem] font-semibold tracking-normal [font-family:var(--font-sans)]">{step.title}</h3>
                    <p className="mt-1 text-white/80">{step.text}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>

            <p className="mt-10 text-white/85">
              {locale === "bg" ? "Предпочитате да се обадите?" : "Prefer to call?"}{" "}
              <a href={dojo.phoneHref} className="font-semibold text-white underline underline-offset-4">
                {dojo.phone}
              </a>
            </p>
          </div>

          <div className="lg:col-span-7">
            <LeadForm locale={locale} kind="free-training" />
          </div>
        </div>
      </section>

      {/* ---------- INSTRUCTOR ---------- */}
      <section className="bg-white py-[var(--section)]" aria-labelledby="sensei">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Photo
              name="kids-group-sensei"
              alt={locale === "bg" ? "Сенсей Тодор Гетов, VI Дан Айкикай, с детската група" : "Sensei Todor Getov, 6th Dan Aikikai, with the children's group"}
              sizes="(min-width: 1024px) 448px, 90vw"
              className="mx-auto aspect-[4/5] max-w-md rounded-[var(--radius-m)]"
              imgClassName="object-[50%_60%]"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow">{c.instructorEyebrow}</p>
            <h2 id="sensei" className="mt-3 text-h2">
              {c.instructorName}
            </h2>
            <p className="mt-2 text-lg font-semibold text-ai">{c.instructorRank}</p>
            <p className="mt-6 text-lead text-ink-soft">{c.instructorBio}</p>
          </div>
        </div>
      </section>

      {/* ---------- PATH TO HARMONY: sumi-ink band, text + panorama ---------- */}
      <section className="on-dark relative overflow-hidden bg-sumi py-[var(--section)] text-white" aria-labelledby="path">
        <div className="container-x">
          <h2 id="path" className="text-h2">
            {c.pathTitle}
          </h2>
          <p className="mt-5 max-w-[58ch] text-lead text-white/80">{c.pathText}</p>
          <Photo
            name="dojo-hall-warm-2"
            alt={locale === "bg" ? "Празната зала на доджото, огряна от слънце" : "The empty dojo hall in the afternoon sun"}
            sizes="(min-width: 1320px) 1240px, 100vw"
            className="mt-12 aspect-[21/9] rounded-[var(--radius-m)]"
            imgClassName="object-[50%_80%]"
          />
        </div>
      </section>

      {/* ---------- GALLERY ---------- */}
      <section className="py-[calc(var(--section)*0.8)]" aria-labelledby="gallery">
        <div className="container-x">
          <h2 id="gallery" className="text-h2">
            {c.galleryTitle}
          </h2>
          <RevealGroup className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[250px] md:grid-cols-12">
            {gallery.map((g) => (
              <RevealItem key={g.name} className={g.span}>
                <Photo name={g.name} alt={g.alt[locale]} sizes={g.sizes} className="h-full rounded-[var(--radius-m)]" />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ---------- NEWS ---------- */}
      <section className="bg-white py-[var(--section)]" aria-labelledby="news">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="news" className="text-h2">
              {c.newsTitle}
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
    </>
  );
}
