// Builds docs/concepts-v2/specs.json and SPECS.md from directions.json and the judge's choice
// (20 ids in gallery order, with font overrides that remove display-font collisions).
// Usage: node docs/concepts-v2/tools/make-specs.mjs
import { readFileSync, writeFileSync } from "node:fs";

const W = "docs/concepts-v2";
const all = JSON.parse(readFileSync(`${W}/directions.json`, "utf8"));
const byId = Object.fromEntries(all.map((d) => [d.id, d]));

// Judge's choice (Fable, 2026-10-28): 20 of 42, ordered light → mixed → dark.
const CHOICE = [
  { id: "A01", slug: "hartiya" },
  { id: "A02", slug: "reshetka" },
  { id: "A03", slug: "cianotipiya" },
  { id: "A06", slug: "sadarzhanie" },
  { id: "A13", slug: "kontakten-list" },
  { id: "A14", slug: "ploskosti" },
  { id: "C04", slug: "tablo" },
  { id: "C09", slug: "surov-red", font_display: "Unbounded 700 (variable 200-900) at clamp(48px, 120px) for the headline and module titles; replaces Montserrat so no two concepts share a display face" },
  { id: "B14", slug: "vestnik" },
  { id: "B06", slug: "sashiko" },
  { id: "B09", slug: "horizont", font_display: "Onest 800 (variable) for the headline and section titles; replaces Manrope 800, which belongs to concept 02" },
  { id: "C05", slug: "tri-znaka", font_display: "Prata 400 at clamp(40px, 88px) for Bulgarian headings (one weight only, so hierarchy comes from size); Noto Serif JP 900 only for the three kanji 合 氣 道 at 200 to 260px; replaces Cormorant Garamond, which belongs to concept 01" },
  { id: "C14", slug: "dve-vrati", font_display: "Wix Madefor Display 800 at clamp(40px, 88px); replaces Rubik, which belongs to concept 05" },
  { id: "B03", slug: "plakat" },
  { id: "B04", slug: "sin-plan", font_display: "Spectral 600 (and 300 for very large sizes) for headings; replaces Source Serif 4, which belongs to concept 03" },
  { id: "B05", slug: "fener" },
  { id: "B08", slug: "tatami", font_display: "Geologica 300 for the hero and 500 for section titles (variable, with the Cyrillic forms); replaces Jost, which belongs to concept 07" },
  { id: "B10", slug: "hronika" },
  { id: "B13", slug: "dvoyna-zala" },
  { id: "C12", slug: "kadri", font_display: "Piazzolla 500 (opsz auto, use the display optical size for the large captions); replaces Source Serif 4, which belongs to concept 03" },
];

const specs = CHOICE.map((c, i) => {
  const d = byId[c.id];
  if (!d) throw new Error(`missing direction ${c.id}`);
  const num = String(i + 1).padStart(2, "0");
  return { ...d, num, slug: c.slug, file: `${W}/concepts/${num}-${c.slug}.html`, font_display: c.font_display ?? d.font_display, original_id: c.id };
});
writeFileSync(`${W}/specs.json`, JSON.stringify(specs, null, 1));

const fields = [
  ["theme", "Тема"], ["font_display", "Шрифт за заглавия"], ["font_text", "Шрифт за текст"], ["palette", "Цветова система"],
  ["blue_role", "Ролята на синьото"], ["composition", "Композиция"], ["photo_treatment", "Снимки"], ["motion", "Движение"],
  ["signature", "Подпис"], ["architecture", "Архитектура"], ["hero", "Първи екран"], ["mobile", "Телефон"],
  ["css_features", "CSS"], ["risk", "Риск"],
];
let md = `# SPECS v2: 20 избрани визуални системи\n\nИзбрани от 42 посоки (3 sonnet агента по 14, семейства A светли, B тъмни/смесени, C необичайна композиция) на 2026-10-28. Критерии: оригиналност, модерност, усещане за доджо, яснота за родител за 5 секунди, изпълнимост в един HTML файл. Матрица на различията: никакви две концепции със същия шрифт за заглавия, същата цветова логика или същия принцип на композицията. Седем са светли, шест смесени, седем тъмни.\n\nПълните данни са в \`specs.json\` (същото съдържание, машинно четимо; строителите четат оттам).\n\n`;
md += `| № | Име | Тема | Заглавия | Текст | Една линия |\n|---|---|---|---|---|---|\n`;
for (const s of specs) md += `| ${s.num} | ${s.name_bg} | ${s.theme} | ${s.font_display.split("(")[0].split(",")[0].split(";")[0].trim()} | ${s.font_text.split("(")[0].split(",")[0].split(";")[0].trim()} | ${s.one_line} |\n`;
md += `\n## Отхвърлени посоки и защо\n\n`;
const reasons = {
  A04: "Татами като светъл под: същата идея като 17 (Татами, тъмна), която е по-отличима.",
  A05: "Една огромна кондензирана дума: по-слаб вариант на 08/кинетичния шрифт; кондензираният дисплей отива в C08, който също отпадна (виж по-долу).",
  A07: "Техническа плоча с водещи линии: добра, но Oswald е зает от 14 (Плакат) и идеята е по-близка до 03 (Цианотипия).",
  A08: "Есе с бележки в полето: Lora е зает от 16 (Фенер); колоната за четене прилича на C13.",
  A09: "Галерия: тишината и сериф-композицията се припокриват с 01 (Хартия) и 04 (Съдържание).",
  A10: "Печатен брой с разтвори: същата идея като B07, и двете падат заради Literata/Playfair колизии и близост до 09 (Вестник).",
  A11: "Фиксиран прозорец със снимка вляво: същата идея като C06 и 19 (Двойна зала); избрана е 19.",
  A12: "Ос на деня: програмата като лице на сайта, същата идея като 07 (Табло), което има по-силен подпис.",
  B01: "Среднощ: нощната страница се припокрива с 16 (Фенер) и Cormorant е зает от 01.",
  B02: "Печат със свитък и ханко: ханкото е подписът на 01 (Хартия).",
  B07: "Тъмен разтвор на списание: Playfair е зает от 04; близо до A10 и 09.",
  B11: "Синя зала: синият фон е логиката на 06 (Плоскости).",
  B12: "Зазоряване: седем ленти от полунощ до зора рискуват да изглеждат като градиентен шаблон.",
  C01: "Вестник (светъл): избран е 09 (Вестник на вестникарска хартия, PT Serif), Playfair е зает.",
  C02: "Правилник: интересна структура, но суха за родител; Literata е зает от 10 (Сашико).",
  C03: "Тъмно съдържание: същата идея като 04 (Съдържание).",
  C06: "Рамка за записване: същата идея като 19 (Двойна зала).",
  C07: "Хоризонтален свитък: висок риск на телефон и за достъпност.",
  C08: "Кинетичен кондензиран шрифт: ефектен, но граничи с гимик и с „фитнес“ усещане.",
  C10: "Тъмно бенто: познат шаблон, рискът от генеричност е най-висок.",
  C11: "Стена от плакати: сложна за довършване в един файл; Raleway колизия.",
  C13: "Една колона: близо до A08 и до 20 (Кадри), което е по-силно.",
};
for (const d of all) if (!specs.find((s) => s.original_id === d.id)) md += `- **${d.id} ${d.name_bg}**: ${reasons[d.id] ?? "по-слаба от избраните в същото семейство."}\n`;
md += `\n## Спецификации\n\n`;
for (const s of specs) {
  md += `### ${s.num} ${s.name_bg} (\`${s.num}-${s.slug}.html\`, посока ${s.original_id})\n\n${s.one_line}\n\n`;
  for (const [k, label] of fields) md += `- **${label}:** ${s[k]}\n`;
  md += `\n`;
}
writeFileSync(`${W}/SPECS.md`, md.replace(/—/g, ","));
console.log(specs.length, "specs;", specs.map((s) => `${s.num} ${s.name_bg}`).join(", "));
