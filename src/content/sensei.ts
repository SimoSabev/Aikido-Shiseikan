import type { Locale } from "@/lib/site";

/**
 * /сенсей (design v25, concept 25 sensei.html). BG is the concept's copy; EN is its mirror.
 * Facts are the sourced ones (dojo/people.md): VI Dan Aikikai, aikido since 1990, AWA member;
 * AWA founded 2005 by Shihan Andrew Sato, VII Dan Aikikai; the summer seminar in Varna, June 2026.
 */

export interface Credential {
  term: string;
  value: string;
}

export interface GlossaryWord {
  word: string;
  meaning: string;
}

export interface SenseiCopy {
  title: string;
  lead: string;
  facts: { rank: string; since: string; awa: string };
  sensei: { title: string; photoAlt: string; credentials: readonly Credential[]; quote: string; phoneBefore: string };
  awa: { title: string; photoAlt: string; member: string; credentials: readonly Credential[]; seminar: string };
  art: { title: string; quote: string; paragraphs: readonly string[]; glossaryTitle: string; glossary: readonly GlossaryWord[] };
}

const NB = " ";

const bg: SenseiCopy = {
  title: "Сенсей и доджо",
  lead: "Тодор Гетов е основател и главен инструктор на Шисейкан Айкидо Доджо.",
  facts: { rank: `VI${NB}дан Айкикай`, since: `Практикува айкидо от 1990${NB}г.`, awa: "Част от Aikido World Alliance" },
  sensei: {
    title: "Сенсей Тодор Гетов",
    photoAlt: "Сенсей с детската група в залата",
    credentials: [
      { term: "Степен", value: `VI${NB}дан Айкикай` },
      { term: "Практикува айкидо", value: `от 1990${NB}г.` },
      { term: "Организация", value: "Aikido World Alliance" },
    ],
    quote: "Той ръководи обучението с фокус върху стабилна техническа основа и дългосрочен напредък в практиката.",
    phoneBefore: "Телефонът на доджото е неговият:",
  },
  awa: {
    title: "Aikido World Alliance",
    photoAlt: "Шихан Андрю Сато пред калиграфия",
    member: "Шисейкан е член на Aikido World Alliance (AWA).",
    credentials: [
      { term: "AWA е основана", value: `2005${NB}г.` },
      { term: "Основател на AWA", value: `Шихан Андрю Сато, VII${NB}дан Айкикай` },
      { term: "Летен семинар", value: `Варна, юни 2026${NB}г.` },
    ],
    // OWNER-CONFIRM (Q17): whether the summer seminar is held every year.
    seminar: `През юни 2026${NB}г. доджото посрещна Шихан Сато и гости от цял свят на летния семинар във Варна.`,
  },
  art: {
    title: "Айкидо без състезания",
    quote: "„Обучението по айкидо не акцентува към боя и състезателния принцип.“",
    paragraphs: [
      "Айкидо е традиционно японско бойно изкуство, създадено от О’Сенсей Морихей Уешиба. Тренирате с партньор: единият изпълнява техниката, другият я приема и се учи да пада безопасно.",
      "Бойните знания развиват защитните навици и поведението в житейски ситуации. Подпомагат се лидерските умения, работата в екип и вземането на решения, за които се носи отговорност.",
    ],
    glossaryTitle: "Думи, които ще чуете в залата",
    glossary: [
      { word: "доджо", meaning: "залата за тренировки" },
      { word: "рей", meaning: "поклон" },
      { word: "сейза", meaning: "седеж на колене" },
      { word: "укеми", meaning: "безопасно падане" },
      { word: "уке и наге", meaning: "който приема и който изпълнява техниката" },
      { word: "татами", meaning: "постелката" },
      { word: "кейкоги", meaning: "тренировъчното облекло" },
      { word: "хакама", meaning: "традиционните широки панталони с плисета, които се носят от определена степен" },
      { word: "шихан", meaning: "титла на старши учител" },
      { word: "О’Сенсей", meaning: "Морихей Уешиба, създателят на айкидо" },
    ],
  },
};

const en: SenseiCopy = {
  title: "Sensei and dojo",
  lead: "Todor Getov is the founder and head instructor of Shiseikan Aikido Dojo.",
  facts: { rank: `6th${NB}Dan Aikikai`, since: "Training in aikido since 1990", awa: "Part of the Aikido World Alliance" },
  sensei: {
    title: "Sensei Todor Getov",
    photoAlt: "Sensei with the kids' group in the hall",
    credentials: [
      { term: "Rank", value: `6th${NB}Dan Aikikai` },
      { term: "Training in aikido", value: "since 1990" },
      { term: "Organisation", value: "Aikido World Alliance" },
    ],
    quote: "He leads the training with a focus on a stable technical foundation and long-term progress in practice.",
    phoneBefore: "The dojo phone is his:",
  },
  awa: {
    title: "Aikido World Alliance",
    photoAlt: "Shihan Andrew Sato in front of a calligraphy",
    member: "Shiseikan is a member of the Aikido World Alliance (AWA).",
    credentials: [
      { term: "AWA was founded", value: "2005" },
      { term: "Founder of AWA", value: `Shihan Andrew Sato, 7th${NB}Dan Aikikai` },
      { term: "Summer seminar", value: "Varna, June 2026" },
    ],
    seminar: "In June 2026 the dojo welcomed Shihan Sato and guests from around the world to the summer seminar in Varna.",
  },
  art: {
    title: "Aikido without competition",
    quote: "“Aikido training does not emphasise fighting or competition.”",
    paragraphs: [
      "Aikido is a traditional Japanese martial art created by O’Sensei Morihei Ueshiba. You train with a partner: one performs the technique, the other receives it and learns to fall safely.",
      "Martial knowledge builds protective habits and shapes how you act in everyday situations. It supports leadership, teamwork and making decisions you take responsibility for.",
    ],
    glossaryTitle: "Words you will hear in the dojo",
    glossary: [
      { word: "dojo", meaning: "the training hall" },
      { word: "rei", meaning: "a bow" },
      { word: "seiza", meaning: "kneeling, sitting on your heels" },
      { word: "ukemi", meaning: "falling safely" },
      { word: "uke and nage", meaning: "the one who receives and the one who performs the technique" },
      { word: "tatami", meaning: "the mat" },
      { word: "keikogi", meaning: "the training uniform" },
      { word: "hakama", meaning: "traditional wide pleated trousers, worn from a certain grade" },
      { word: "shihan", meaning: "a title for a senior teacher" },
      { word: "O’Sensei", meaning: "Morihei Ueshiba, the founder of aikido" },
    ],
  },
};

export const senseiCopy: Record<Locale, SenseiCopy> = { bg, en };

export const SENSEI_PHOTOS = {
  sensei: { src: "/media/v25/photos/kids-group-sensei.webp", width: 1800, height: 1198, position: "50% 40%" },
  sato: { src: "/media/v25/photos/shihan-sato-1.webp", width: 759, height: 900 },
} as const;
