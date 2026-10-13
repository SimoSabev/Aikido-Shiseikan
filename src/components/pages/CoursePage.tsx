import { PageHero } from "@/components/PageHero";
import { LeadForm } from "@/components/LeadForm";
import { Photo } from "@/components/Media";
import { ContactCard } from "@/components/ContactCard";
import type { Locale } from "@/lib/site";

type Props = { locale: Locale };

const copy = {
  bg: {
    eyebrow: "Попълнете нашия",
    title: "Формуляр за записване",
    lead: "В Шисейкан Айкидо Доджо предлагаме занимания за малки и големи, в удобни часове сутрин, вечер и през уикендите.",
    lead2: "Попълнете формата и ще се свържем с вас за повече информация относно тренировки, групи и курсове.",
    about: "За курса",
    aboutText:
      "Айкидо е японско бойно изкуство, създадено от О’Сенсей Морихей Уешиба в началото на 20 век. Курсът е подходящ за жени и мъже без опит в Айкидо и не изисква специални физически способности. След завършване на курса участниците могат да продължат обучението си в редовните занимания към клуба.",
    tatami: "Очакваме ви на татамито",
  },
  en: {
    eyebrow: "Fill out our",
    title: "Registration form",
    lead: "At Shiseikan Aikido Dojo, we offer classes for young and old, at convenient times in the morning, evening, and on weekends.",
    lead2: "Fill out the form and we will contact you for more information about training, groups and courses.",
    about: "About the course",
    aboutText:
      "Aikido is a Japanese martial art created by O’Sensei Morihei Ueshiba in the early 20th century. The course suits women and men with no Aikido experience and requires no special physical abilities. Afterwards, participants can continue in the club’s regular classes.",
    tatami: "We await you on the tatami",
  },
} as const;

export function CoursePage({ locale }: Props) {
  const c = copy[locale];
  const lead = (
    <>
      <p>{c.lead}</p>
      <p className="mt-4">{c.lead2}</p>
    </>
  );
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} lead={lead} />
      <section className="pb-[var(--section)]">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <LeadForm locale={locale} kind="course" />
          </div>
          <aside className="space-y-6 lg:col-span-5">
            <ContactCard locale={locale} />
            <div className="reveal overflow-hidden rounded-[var(--radius-l)] bg-white ring-1 ring-ink/8">
              <Photo name="adults-seiza-line" alt={c.tatami} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[16/9]" />
              <div className="p-7">
                <h2 className="text-h3">{c.about}</h2>
                <p className="mt-3 text-ink-soft">{c.aboutText}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
