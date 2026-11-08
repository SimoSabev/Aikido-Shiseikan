import { collection, config, fields, singleton } from "@keystatic/core";
import { wrapper } from "@keystatic/core/content-components";
import { FILE_SLUG_PATTERN, SLUG_PATTERN, bgSlug, fileSlug } from "./lib/slug";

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
const TIME_OR_EMPTY = { regex: /^(([01]\d|2[0-3]):[0-5]\d)?$/, message: "Час във вид ЧЧ:ММ, например 19:00, или празно" };
const DAYS = ["Понеделник", "Вторник", "Сряда", "Четвъртък", "Петък", "Събота", "Неделя"];
const GROUPS = [
  { label: "Деца", value: "kids" },
  { label: "Възрастни", value: "adults" },
  { label: "Смесена", value: "mixed" },
] as const;

const HTTPS_OR_EMPTY = { regex: /^(https:\/\/\S+)?$/, message: "Адрес, който започва с https://, или празно" };
const POST_IMAGES = { directory: "public/media/posts", publicPath: "/media/posts/" };

const FAQ_ITEMS = (lang: string, token: string) =>
  fields.array(
    fields.object({
      q: fields.text({ label: "Въпрос", validation: { isRequired: true } }),
      a: fields.text({
        label: "Отговор",
        multiline: true,
        validation: { isRequired: true },
        description: `Напишете ${token} там, където трябва да стои телефонът: сайтът слага телефона от „Контакти“.`,
      }),
    }),
    {
      label: `Въпроси ${lang}`,
      description: "Първият въпрос стои отворен на страницата. Подредете ги с плъзгане.",
      itemLabel: (p) => p.fields.q.value || "Нов въпрос",
    },
  );

export default config({
  storage,
  locale: "bg-BG",
  ui: {
    brand: { name: "Шисейкан" },
    navigation: { Съдържание: ["posts", "faq", "partners"], Настройки: ["schedule", "notice", "contacts"] },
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
        cancellations: fields.array(
          fields.object({
            from: fields.date({ label: "От дата", validation: { isRequired: true } }),
            to: fields.date({
              label: "До дата (включително)",
              description: "Оставете празно, ако е само един ден.",
            }),
            start: fields.text({
              label: "Час на тренировката",
              description: "Например 19:00, ако се отменя само тази тренировка. Празно: всички тренировки в тези дни.",
              validation: { pattern: TIME_OR_EMPTY },
            }),
            reason: fields.text({ label: "Причина (вижда се само тук)", description: "Например: Коледа. Не излиза на сайта." }),
          }),
          {
            label: "Отменени тренировки",
            description:
              "Сайтът не показва отменена тренировка като „следваща“ и я отбелязва в седмицата. Минали дати не пречат; можете да ги изтриете.",
            itemLabel: (p) =>
              `${p.fields.from.value ?? "без дата"}${p.fields.to.value && p.fields.to.value !== p.fields.from.value ? ` до ${p.fields.to.value}` : ""}, ${p.fields.start.value || "всички тренировки"}${p.fields.reason.value ? ` (${p.fields.reason.value})` : ""}`,
          },
        ),
      },
    }),
    faq: singleton({
      label: "Чести въпроси",
      path: "src/content/data/faq",
      format: { data: "json" },
      schema: {
        bg: FAQ_ITEMS("на български", "{телефон}"),
        en: FAQ_ITEMS("на английски", "{phone}"),
      },
    }),
    contacts: singleton({
      label: "Контакти",
      path: "src/content/data/contacts",
      format: { data: "json" },
      schema: {
        phone: fields.text({
          label: "Телефон",
          description: "Както да се вижда, например +359 888 005561. Сменя телефона навсякъде: бутоните, формата, долния край, Google.",
          validation: { isRequired: true },
        }),
        email: fields.text({
          label: "Имейл",
          description: "Показва се на сайта. Заявките от формата идват също тук, освен ако при настройката на сайта е зададен друг адрес.",
          validation: { isRequired: true },
        }),
        streetBg: fields.text({ label: "Адрес на български", description: "Без града (Варна се добавя сам).", validation: { isRequired: true } }),
        streetEn: fields.text({ label: "Адрес на английски", description: "Without the city.", validation: { isRequired: true } }),
        facebook: fields.text({ label: "Facebook", description: "Пълният адрес с https://. Празно: връзката не се показва.", validation: { pattern: HTTPS_OR_EMPTY } }),
        instagram: fields.text({ label: "Instagram", description: "Пълният адрес с https://. Празно: връзката не се показва.", validation: { pattern: HTTPS_OR_EMPTY } }),
      },
    }),
    partners: singleton({
      label: "Спонсори",
      path: "src/content/data/partners",
      format: { data: "json" },
      schema: {
        partners: fields.array(
          fields.object({
            name: fields.slug({
              name: { label: "Име", validation: { isRequired: true } },
              slug: {
                label: "Име на файла с логото",
                description: "Попълва се само от името, на латиница.",
                generate: fileSlug,
                validation: { pattern: { regex: FILE_SLUG_PATTERN, message: "Само малки латински букви, цифри и тирета" } },
              },
            }),
            href: fields.url({ label: "Сайт", validation: { isRequired: true } }),
            logo: fields.image({
              label: "Лого",
              description: "PNG, JPG или WebP, по-добре широко и без бяла рамка около знака.",
              directory: "public/media/partners",
              publicPath: "/media/partners/",
              validation: { isRequired: true },
            }),
          }),
          {
            label: "Спонсори",
            description: "Показват се в този ред на „Спонсори“ и „Контакти“.",
            itemLabel: (p) => p.fields.name.value.name || "Нов спонсор",
            // each logo is saved as /media/partners/partners/<file name>/logo.png, so moving a sponsor never swaps logos
            slugField: "name",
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
