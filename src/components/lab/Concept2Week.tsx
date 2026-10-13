import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { Photo } from "@/components/Media";
import { WeekSchedule } from "@/components/WeekSchedule";
import { Reveal } from "@/components/motion/Reveal";
import { buttonClass } from "@/components/ui";
import { audiences, faq, offer, signUp } from "./copy";
import { ClassTimes, ContactLines, FORM_ANCHOR, KindKeys, PhoneLink } from "./parts";
import { UpcomingRows } from "./UpcomingRows";
import { NewsList } from "./NewsList";
import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import { localePath } from "@/lib/site";
import { t } from "@/lib/i18n";
import "./lab.css";

const d = t("bg");
const h2 = "font-display text-[clamp(1.5rem,1.1rem+1.2vw,2.1rem)] font-semibold leading-tight tracking-[-0.025em]";
const section = "border-t border-ink/15 py-14 lg:py-20";

/**
 * Concept 2, "Програма": answer "when can I come?" first. No photograph in the
 * first screen: the live week is the hero object. Dense, tabular, hairline
 * rules, light motion only.
 */
export function Concept2Week() {
  return (
    <>
      {/* ---------- FIRST SCREEN: the offer on the left, the live week on the right ---------- */}
      <section className="pb-14 pt-[calc(var(--header-h)+2rem)] lg:pb-20 lg:pt-[calc(var(--header-h)+3.5rem)]">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5 lg:pt-4">
            <p className="font-semibold text-ai">{offer.kicker}</p>
            <h1 className="mt-4 font-display text-[clamp(1.9rem,1.1rem+2.6vw,3.3rem)] font-semibold leading-[1.02] tracking-[-0.035em]">{offer.h1}</h1>
            <p className="mt-5 max-w-[32rem] text-lead text-ink-soft">{d.cta.reassure}.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-1">
              <Link href={FORM_ANCHOR} className={buttonClass("primary", "", "lg")}>
                {d.cta.freeClass}
              </Link>
              <PhoneLink />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[var(--radius-m)] bg-white ring-1 ring-ink/12">
              <div className="flex flex-col gap-1 border-b border-ink/12 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h2 className="font-display text-[1.25rem] font-semibold tracking-[-0.02em]">Тази седмица</h2>
                <p className="text-[0.9rem] text-ink-soft">Изберете час, формулярът се попълва сам</p>
              </div>
              <UpcomingRows count={5} />
              <div className="border-t border-ink/12 px-5 py-1">
                <Link href={localePath("bg", "/програма")} className="inline-flex min-h-11 items-center font-semibold text-ai underline-offset-4 hover:underline">
                  Всички часове
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- WHICH GROUP: text tabs are plain anchors, each leads to a compact block ---------- */}
      <section className={section} aria-labelledby="groups">
        <div className="container-x">
          <h2 id="groups" className={h2}>
            Коя група е за вас
          </h2>
          <nav aria-label="Групи" className="mt-8 flex gap-8 border-b border-ink/15">
            {audiences.map((a) => (
              <a
                key={a.id}
                href={`#${a.id}`}
                className="-mb-px inline-flex min-h-12 items-center border-b-2 border-transparent text-[1.05rem] font-semibold transition-colors duration-150 hover:border-ink"
              >
                {a.title}
              </a>
            ))}
          </nav>
          <div className="divide-y divide-ink/12">
            {audiences.map((a) => (
              <Reveal key={a.id} className="scroll-mt-28 py-8">
                <article id={a.id} className="grid gap-6 md:grid-cols-12 md:items-center md:gap-10">
                  <Photo
                    name={a.photo}
                    alt={a.alt}
                    sizes="(min-width: 768px) 25vw, 100vw"
                    className="aspect-[4/3] rounded-[var(--radius-s)] md:col-span-3"
                    imgClassName={a.focus}
                  />
                  <div className="md:col-span-5">
                    <KindKeys kinds={a.kinds} className="text-[0.95rem] font-semibold text-ink-soft" />
                    <h3 className="mt-2 text-h3">{a.title}</h3>
                    <p className="mt-2 max-w-[44ch] text-ink-soft">{a.sentence}</p>
                  </div>
                  <ClassTimes kinds={a.kinds} className="md:col-span-4" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- THE WHOLE WEEK ---------- */}
      <section className={section} aria-labelledby="week">
        <div className="container-x">
          <h2 id="week" className={h2}>
            Цялата седмица
          </h2>
          <div className="mt-10">
            <WeekSchedule locale="bg" />
          </div>
        </div>
      </section>

      {/* ---------- FAQ: native details, confirmed answers only ---------- */}
      <section className={section} aria-labelledby="faq">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <h2 id="faq" className={`${h2} lg:col-span-4`}>
            Въпроси преди първата тренировка
          </h2>
          <div className="lab-faq border-t border-ink/20 lg:col-span-8">
            {faq.map((item) => (
              <details key={item.q} className="group border-b border-ink/15">
                <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 py-3 text-[1.05rem] font-semibold">
                  {item.q}
                  <CaretDown size={20} weight="bold" aria-hidden className="lab-faq-caret flex-none text-ink-soft" />
                </summary>
                <p className="max-w-[62ch] pb-5 pr-10 text-ink-soft">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- SIGN-UP ---------- */}
      <section id="zapishi-se" className={`${section} bg-white`} aria-labelledby="signup">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 id="signup" className={h2}>
              {signUp.title}
            </h2>
            <p className="mt-5 text-lead text-ink-soft">{signUp.text}</p>
            <ContactLines className="mt-8 text-ink-soft" />
          </div>
          <div className="lg:col-span-7">
            <LeadForm locale="bg" kind="free-training" />
          </div>
        </div>
      </section>

      {/* ---------- NEWS: a plain dated list ---------- */}
      <section className={section} aria-labelledby="news">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="news" className={h2}>
              Новини и семинари
            </h2>
            <Link href={localePath("bg", "/новини")} className="inline-flex min-h-11 items-center font-semibold text-ai underline-offset-4 hover:underline">
              {d.cta.allNews}
            </Link>
          </div>
          <NewsList />
        </div>
      </section>
    </>
  );
}
