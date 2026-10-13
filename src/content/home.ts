import type { Locale } from "@/lib/site";
import type { PhotoKey } from "./photos";

/**
 * Home page copy. BG text is carried over verbatim from the Wix home page
 * (docs/wix-audit/content/home.md); additions are marked NEW and should be
 * reviewed by the dojo. EN mirrors the Wix /en page.
 */
interface Door {
  title: string;
  text: string;
  href: string;
  photo: PhotoKey;
  /** object-position utility for narrow crops. */
  focus?: string;
  alt: string;
}

interface Step {
  title: string;
  text: string;
}

export interface HomeContent {
  eyebrow: string;
  h1: string;
  tagline: string;
  offerTitle: string;
  offerText: string;
  doors: Door[];
  pathTitle: string;
  pathText: string;
  stats: { value: string; label: string }[];
  scheduleTitle: string;
  scheduleLead: string;
  instructorEyebrow: string;
  instructorName: string;
  instructorRank: string;
  instructorBio: string;
  instructorCta: string;
  firstTitle: string;
  firstLead: string;
  steps: Step[];
  galleryTitle: string;
  newsTitle: string;
  finalTitle: string;
  finalText: string;
  finalCourse: string;
}

const bg: HomeContent = {
  eyebrow: "Традиционно японско бойно изкуство",
  h1: "Шисейкан Айкидо Доджо",
  tagline: "Дисциплина, сила и увереност за всички възрасти",
  offerTitle: "Какво предлагаме?",
  offerText:
    "Шисейкан Айкидо Доджо предлага тренировки по Айкидо за начинаещи, деца и възрастни. В приятелска и подкрепяща среда ще откриете изкуството на Айкидо: път към сила, баланс и увереност. Нашите занимания развиват координация, гъвкавост и издръжливост, като същевременно изграждат дисциплина, спокойствие и правилна нагласа за ежедневието. Освен по-добра физическа подготовка, ще усвоите и ефективни техники за самозащита, които дават сигурност и увереност в различни ситуации.",
  doors: [
    {
      title: "Начинаещи",
      text: "Без опит и без специална подготовка. Курсът въвежда основите стъпка по стъпка.",
      href: "/курс",
      photo: "adults-hakama-throw",
      alt: "Инструктор показва хвърляне на тренировка в Шисейкан Айкидо Доджо",
    },
    {
      title: "Група за деца",
      text: "Координация, дисциплина и самообладание в игрива, безопасна среда.",
      href: "/програма",
      photo: "kids-seiza-row",
      focus: "object-[88%_50%]",
      alt: "Деца в сейза на татамито по време на детска тренировка",
    },
    {
      title: "Група за възрастни",
      text: "Сутрешни, вечерни и уикенд тренировки за поддържане на форма и техника.",
      href: "/програма",
      photo: "seminar-practice-1",
      alt: "Възрастни практикуват айкидо по двойки",
    },
  ],
  pathTitle: "Айкидо - пътят към хармонията",
  pathText:
    "Айкидо е традиционно японско бойно изкуство, създадено от О’Сенсей Морихей Уешиба. Обучението в това изкуство не акцентува към боя и състезателния принцип. Бойните знания, които се придобиват развиват защитните навици, усъвършенстват поведението в основни житейски ситуации, с които хората се сблъскват. Подпомагат се лидерските умения, да се работи в екип и да се вземат решения, за които да се носи отговорност.",
  stats: [
    { value: "30", label: "години Шисейкан Айкидо Доджо" },
    { value: "VI", label: "Дан Айкикай, главен инструктор" },
    { value: "9", label: "тренировки седмично" },
    { value: "50+", label: "доджота в Aikido World Alliance" },
  ],
  scheduleTitle: "Седмична програма",
  scheduleLead: "Занимания за малки и големи, в удобни часове сутрин, вечер и през уикендите.",
  instructorEyebrow: "Нашият инструктор",
  instructorName: "Сенсей Тодор Гетов",
  instructorRank: "VI Дан, главен инструктор",
  instructorBio:
    "Тодор Гетов е главен инструктор на Шисейкан Айкидо Доджо с над 35 години опит в практиката и преподаването на айкидо. Носител на VI Дан, той е посветил пътя си на традиционното японско бойно изкуство и на предаването на неговите ценности (дисциплина, уважение и вътрешен баланс) на ученици от всички възрасти. Под негово ръководство всеки тренира в спокойна и подкрепяща среда, в която се учи не само на техника, но и на увереност и самоконтрол.",
  instructorCta: "Запиши се",
  // NEW: first-visit path (review with the dojo)
  firstTitle: "Вашата първа тренировка",
  firstLead: "Няма нужда от опит, кондиция или екипировка. Ето как протича първото ви посещение.",
  steps: [
    { title: "Запишете се", text: "Оставете име и телефон и ще ви се обадим, за да изберем удобен ден." },
    { title: "Елате с удобни дрехи", text: "Спортен екип е достатъчен. Кимоно не е нужно за първата тренировка." },
    { title: "Учим ви да падате безопасно", text: "Започваме с основите: стойка, движение и безопасно падане (укеми)." },
    { title: "Решете спокойно", text: "Първата тренировка е безплатна. Ако ви хареса, продължавате в група." },
  ],
  galleryTitle: "Галерия",
  newsTitle: "Новини и семинари",
  finalTitle: "Елате на първата си тренировка",
  finalText: "Първата тренировка е безплатна. Елате, вижте залата и решете спокойно.",
  finalCourse: "Курс за начинаещи",
};

const en: HomeContent = {
  eyebrow: "Traditional Japanese martial art",
  h1: "Shiseikan Aikido Dojo",
  tagline: "Discipline, strength and confidence for all ages",
  offerTitle: "What we offer",
  offerText:
    "Shiseikan Aikido Dojo offers Aikido training for beginners, children and adults. In a friendly and supportive environment you will discover the art of Aikido, a path to strength, balance and confidence. Our classes develop coordination, flexibility and endurance while building discipline, calm and the right mindset for everyday life. Beyond better physical fitness, you will learn effective self-defence techniques that bring security and confidence in different situations.",
  doors: [
    {
      title: "Beginners",
      text: "No experience or special fitness needed. The course introduces the basics step by step.",
      href: "/курс",
      photo: "adults-hakama-throw",
      alt: "An instructor demonstrating a throw at Shiseikan Aikido Dojo",
    },
    {
      title: "Children's group",
      text: "Coordination, discipline and self-control in a playful, safe environment.",
      href: "/програма",
      photo: "kids-seiza-row",
      focus: "object-[88%_50%]",
      alt: "Children sitting in seiza on the mat during a kids class",
    },
    {
      title: "Adults' group",
      text: "Morning, evening and weekend classes to keep fit and refine technique.",
      href: "/програма",
      photo: "seminar-practice-1",
      alt: "Adults practising aikido in pairs",
    },
  ],
  pathTitle: "Aikido: the path to harmony",
  pathText:
    "Aikido is a traditional Japanese martial art created by O’Sensei Morihei Ueshiba. Training does not emphasise fighting or competition. The martial knowledge gained develops protective habits and improves how we act in the everyday situations people face. It supports leadership, teamwork and making decisions you take responsibility for.",
  stats: [
    { value: "30", label: "years of Shiseikan Aikido Dojo" },
    { value: "VI", label: "Dan Aikikai, head instructor" },
    { value: "9", label: "classes every week" },
    { value: "50+", label: "dojos in the Aikido World Alliance" },
  ],
  scheduleTitle: "Weekly schedule",
  scheduleLead: "Classes for young and old, at convenient times in the morning, evening and at weekends.",
  instructorEyebrow: "Our instructor",
  instructorName: "Sensei Todor Getov",
  instructorRank: "6th Dan, head instructor",
  instructorBio:
    "Todor Getov is the head instructor of Shiseikan Aikido Dojo, with more than 35 years of experience practising and teaching aikido. A 6th Dan, he has devoted his path to this traditional Japanese martial art and to passing on its values (discipline, respect and inner balance) to students of all ages. Under his guidance everyone trains in a calm and supportive environment, learning not only technique but also confidence and self-control.",
  instructorCta: "Sign up",
  firstTitle: "Your first class",
  firstLead: "No experience, fitness or equipment needed. Here is how your first visit works.",
  steps: [
    { title: "Sign up", text: "Leave your name and phone number and we’ll call to find a day that suits you." },
    { title: "Come in comfortable clothes", text: "Sportswear is fine. You don’t need a gi for your first class." },
    { title: "We teach you to fall safely", text: "We start with the basics: posture, movement and safe falling (ukemi)." },
    { title: "Decide at your own pace", text: "The first class is free. If you enjoy it, you join a regular group." },
  ],
  galleryTitle: "Gallery",
  newsTitle: "News & seminars",
  finalTitle: "Come to your first class",
  finalText: "Your first class is free. Come, see the dojo and decide in your own time.",
  finalCourse: "Beginners course",
};

export const homeContent: Record<Locale, HomeContent> = { bg, en };
