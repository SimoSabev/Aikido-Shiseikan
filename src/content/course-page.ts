import type { Locale } from "@/lib/site";

/**
 * The Курс page (design v25, concept 25 `kurs.html`). BG is the concept's copy, EN its mirror.
 * Facts: dojo/classes.md (who the course is for, what it covers, continuing in the regular classes).
 * No dates and no price are printed.
 * OWNER-CONFIRM (Q6): dates, length and price of the current beginners course.
 */
export interface CoursePageCopy {
  title: string;
  lead: string;
  learnTitle: string;
  learn: readonly string[];
  after: string;
  /** "Датите на следващия курс:" in bold, then the text before the phone */
  datesLabel: string;
  datesText: string;
  photo: { src: string; width: number; height: number; alt: string; position: string };
}

const PHOTO = { src: "/media/v25/photos/adults-wrist-grab.webp", width: 1800, height: 1198, position: "55% 50%" } as const;

const bg: CoursePageCopy = {
  title: "Курс за начинаещи",
  lead: "Курсът е подходящ за жени и мъже без опит в айкидо и не изисква специални физически способности.",
  learnTitle: "В курса се учат",
  learn: ["основите на хвърлянията", "контрол на ставите", "как да се отстъпи от атаката", "принципите на айкидо"],
  after: "След курса можете да продължите в редовните тренировки на клуба.",
  datesLabel: "Датите на следващия курс:",
  datesText: "обадете се на",
  photo: { ...PHOTO, alt: "Двама практикуващи упражняват хват за китка" },
};

const en: CoursePageCopy = {
  title: "Beginners’ course",
  lead: "The course suits women and men with no aikido experience and requires no special physical abilities.",
  learnTitle: "What the course teaches",
  learn: ["the basics of throws", "joint control", "how to move out of the way of an attack", "the principles of aikido"],
  after: "After the course you can carry on in the dojo’s regular classes.",
  datesLabel: "Dates of the next course:",
  datesText: "call",
  photo: { ...PHOTO, alt: "Two practitioners work on a wrist grab" },
};

export const coursePageCopy: Record<Locale, CoursePageCopy> = { bg, en };
