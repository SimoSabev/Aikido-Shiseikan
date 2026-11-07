import { collection, config, fields, singleton } from "@keystatic/core";
import { wrapper } from "@keystatic/core/content-components";
import { SLUG_PATTERN, bgSlug } from "./lib/slug";

/**
 * The content admin at /keystatic (owner guide: docs/ADMIN.md).
 *
 * Local mode (`npm run dev`) edits the files in this folder. GitHub mode is switched on by the
 * NEXT_PUBLIC_KEYSTATIC_STORAGE and NEXT_PUBLIC_KEYSTATIC_REPO variables; every save is then a
 * commit and the site rebuilds. src/lib/admin.ts keeps the admin out of production otherwise.
 *
 * Old Wix posts keep their own keys (published, cover, id, ...) as ignored fields, so saving one
 * never drops them; new posts use `date` and `coverImage`. src/lib/post-parse.ts reads both (on an
 * old post `published` wins; its `date` is only there so the required field is filled).
 */
const repo = process.env.NEXT_PUBLIC_KEYSTATIC_REPO as `${string}/${string}` | undefined;
const storage =
  process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github" && repo
    ? ({ kind: "github", repo } as const)
    : ({ kind: "local" } as const);

const TIME = { regex: /^([01]\d|2[0-3]):[0-5]\d$/, message: "Час във вид ЧЧ:ММ, например 19:00" };
const DAYS = ["Понеделник", "Вторник", "Сряда", "Четвъртък", "Петък", "Събота", "Неделя"];
const GROUPS = [
  { label: "Деца", value: "kids" },
  { label: "Възрастни", value: "adults" },
  { label: "Смесена", value: "mixed" },
] as const;

const POST_IMAGES = { directory: "public/media/posts", publicPath: "/media/posts/" };

export default config({
  storage,
  locale: "bg-BG",
  ui: {
    brand: { name: "Шисейкан" },
    navigation: { Съдържание: ["posts"], Настройки: ["schedule", "notice"] },
  },
  collections: {
    posts: collection({
      label: "Новини",
      path: "src/content/posts/*",
      slugField: "title",
      format: { contentField: "body" },
      entryLayout: "content",
      columns: ["title"],
      schema: {
        title: fields.slug({
          name: { label: "Заглавие", validation: { isRequired: true } },
          slug: {
            label: "Адрес (след /post/)",
            description: "Не сменяйте адреса на публикувана новина.",
            generate: bgSlug,
            validation: { pattern: { regex: SLUG_PATTERN, message: "Само малки букви, цифри и тирета" } },
          },
        }),
        date: fields.date({
          label: "Дата",
          description:
            "Задължителна: денят, под който новината излиза на сайта. При деветте новини от стария сайт тази дата не се използва: те пазят датата, с която са публикувани там.",
          defaultValue: { kind: "today" },
          validation: { isRequired: true },
        }),
        excerpt: fields.text({ label: "Кратко описание", multiline: true }),
        coverImage: fields.image({ label: "Основна снимка", ...POST_IMAGES }),
        coverAlt: fields.text({ label: "Какво се вижда на снимката" }),
        coverIsPoster: fields.checkbox({
          label: "Основната снимка е плакат",
          description: "Плакатът се показва цял в новината, не като снимка в списъка.",
        }),
        categories: fields.multiselect({ label: "Категории", options: [{ label: "Семинари", value: "seminari" }] }),
        draft: fields.checkbox({ label: "Чернова (не се показва на сайта)" }),
        // Keys of the posts migrated from Wix: kept on save, never edited here.
        // Keystatic refuses keys it does not know; the address is the file name, `slug` is history.
        id: fields.ignored(),
        slug: fields.ignored(),
        lang: fields.ignored(),
        published: fields.ignored(),
        updated: fields.ignored(),
        metaDescription: fields.ignored(),
        cover: fields.ignored(),
        video: fields.ignored(),
        minutesToRead: fields.ignored(),
        body: fields.markdoc({
          label: "Текст",
          extension: "md",
          options: { image: POST_IMAGES, table: false, codeBlock: false, code: false },
          components: {
            gallery: wrapper({
              label: "Галерия (снимки по две)",
              description: "Сложете снимките една под друга вътре в галерията.",
              schema: {},
            }),
          },
        }),
      },
    }),
  },
  singletons: {
    schedule: singleton({
      label: "Програма",
      path: "src/content/data/schedule",
      format: { data: "json" },
      schema: {
        classes: fields.array(
          fields.object({
            day: fields.select({
              label: "Ден",
              options: DAYS.map((label, i) => ({ label, value: String(i + 1) })),
              defaultValue: "2",
            }),
            start: fields.text({ label: "Начало", validation: { isRequired: true, pattern: TIME } }),
            end: fields.text({ label: "Край", validation: { isRequired: true, pattern: TIME } }),
            group: fields.select({ label: "Група", options: GROUPS, defaultValue: "adults" }),
            morning: fields.checkbox({
              label: "Сутрешна (светлосин цвят)",
              description: "Само за група Възрастни. При Деца и Смесена отметката не променя нищо.",
            }),
          }),
          {
            label: "Тренировки",
            itemLabel: (p) =>
              `${DAYS[Number(p.fields.day.value) - 1]} ${p.fields.start.value} ${GROUPS.find((g) => g.value === p.fields.group.value)?.label ?? ""}${p.fields.morning.value && p.fields.group.value === "adults" ? " (сутрешна)" : ""}`,
          },
        ),
      },
    }),
    notice: singleton({
      label: "Съобщение над менюто",
      path: "src/content/data/notice",
      format: { data: "json" },
      schema: {
        show: fields.checkbox({ label: "Показвай съобщението" }),
        bg: fields.text({ label: "Текст на български", description: "Едно кратко изречение с деня и часа." }),
        en: fields.text({ label: "Текст на английски", description: "Същото изречение на английски." }),
      },
    }),
  },
});
