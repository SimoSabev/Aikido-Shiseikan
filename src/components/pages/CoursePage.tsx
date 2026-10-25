import { ChapterHead, ChapterSplit } from "@/components/ChapterHead";
import { ContactCard } from "@/components/ContactCard";
import { BookingForm } from "@/components/booking/BookingForm";
import { PageHero } from "@/components/PageHero";
import { TrainedElsewhere } from "@/components/TrainedElsewhere";
import { linkClass } from "@/components/ui";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";

type Props = { locale: Locale };

/**
 * Facts are the ones already on the page and in the 2024 course post. No dates
 * and no price are printed.
 * OWNER-CONFIRM (Q6): dates, length and price of the current beginners course.
 */
const copy = {
  bg: {
    title: "Курс за начинаещи",
    lead: "В Шисейкан Айкидо Доджо предлагаме занимания за малки и големи, в удобни часове сутрин, вечер и през уикендите.",
    photoAlt: "Практикуваща със син колан хвърля седнал партньор на татамито",
    about: "За курса",
    aboutText:
      "Айкидо е японско бойно изкуство, създадено от О’Сенсей Морихей Уешиба в началото на 20 век. Курсът е подходящ за жени и мъже без опит в Айкидо и не изисква специални физически способности. След завършване на курса участниците могат да продължат обучението си в редовните занимания към клуба.",
    dates: "За датите на следващия курс се обадете на",
    formTitle: "Формуляр за записване",
    formLead: "Попълнете формата и ще се свържем с вас за повече информация относно тренировки, групи и курсове.",
    contact: "Контакти",
  },
  en: {
    title: "Beginners course",
    lead: "At Shiseikan Aikido Dojo, we offer classes for young and old, at convenient times in the morning, evening, and on weekends.",
    photoAlt: "A practitioner with a blue belt throws a seated partner on the tatami",
    about: "About the course",
    aboutText:
      "Aikido is a Japanese martial art created by O’Sensei Morihei Ueshiba in the early 20th century. The course suits women and men with no Aikido experience and requires no special physical abilities. Afterwards, participants can continue in the club’s regular classes.",
    dates: "For the dates of the next course, call",
    formTitle: "Registration form",
    formLead: "Fill out the form and we will contact you for more information about training, groups and courses.",
    contact: "Contact",
  },
} as const;

export function CoursePage({ locale }: Props) {
  const c = copy[locale];

  return (
    <>
      <PageHero
        title={c.title}
        lead={c.lead}
        plate={{ photo: "adults-throw-1", alt: c.photoAlt, focus: "object-[55%_60%]", at: "right" }}
      />

      <section className="pb-[var(--major)]" aria-labelledby="about-course">
        <div className="container-x">
          <ChapterSplit id="about-course" title={c.about}>
            <p>{c.aboutText}</p>
            <p className="mt-4 text-ink-soft">
              {c.dates}{" "}
              <a href={dojo.phoneHref} className={linkClass}>
                {dojo.phone}
              </a>
            </p>
          </ChapterSplit>
        </div>
      </section>

      <section className="bg-washi-2 py-[var(--major)]" aria-labelledby="course-form">
        <div className="container-x">
          <ChapterHead id="course-form" title={c.formTitle} lead={c.formLead} />
          <div className="mt-[var(--s-7)] grid gap-12 lg:grid-cols-12 lg:gap-x-12">
            <div className="rounded-[var(--radius-s)] border-t-4 border-ai bg-card p-5 sm:p-8 lg:col-span-6">
              <BookingForm locale={locale} kind="course" />
            </div>
            <aside className="lg:col-span-5 lg:col-start-8" aria-label={c.contact}>
              <ContactCard locale={locale} />
              <div className="mt-8">
                <TrainedElsewhere locale={locale} />
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
