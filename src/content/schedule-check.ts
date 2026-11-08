import data from "./data/schedule.json";

const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;
const GROUPS = new Set(["kids", "adults", "mixed"]);
const DAYS = ["понеделник", "вторник", "сряда", "четвъртък", "петък", "събота", "неделя"];

/**
 * Fails the build when src/content/data/schedule.json (edited in the admin) holds a class the
 * site cannot show: a weekday outside 1 to 7, a time not written HH:MM, an end not after the
 * start, an unknown group, or two classes starting on the same day at the same time (that pair
 * is the `?slot=` id of the sign-up form), or a cancellation without a start date, ending before it
 * starts, or naming an hour no class on those days starts at. The messages are in Bulgarian, for the owner, and name
 * the class as the admin lists it. No `server-only`: next.config.ts runs it too, before any page;
 * only server code imports it, so it adds nothing to the page scripts.
 */
export function assertValidSchedule(): void {
  const seen = new Set<string>();
  const problems = data.classes.flatMap((c, i) => {
    const day = DAYS[Number(c.day) - 1] ?? `ден „${c.day}“`;
    const where = `Тренировка ${i + 1} (${day} ${c.start || "без начален час"})`;
    const out: string[] = [];
    if (!/^[1-7]$/.test(String(c.day))) out.push(`${where}: изберете ден от понеделник до неделя.`);
    if (!HHMM.test(c.start) || !HHMM.test(c.end)) out.push(`${where}: напишете началото и края като ЧЧ:ММ, например 19:00.`);
    else if (c.end <= c.start) out.push(`${where}: краят ${c.end} трябва да е след началото ${c.start}.`);
    if (!GROUPS.has(c.group)) out.push(`${where}: изберете група Деца, Възрастни или Смесена.`);
    const id = `${c.day}-${c.start}`;
    if (seen.has(id)) out.push(`${where}: в същия ден и час вече има тренировка; сменете часа или изтрийте едната.`);
    seen.add(id);
    return out;
  });
  problems.push(...cancellationProblems());
  if (problems.length) {
    throw new Error(`Програмата (админ, „Програма“; файл src/content/data/schedule.json) има грешка:\n  ${problems.join("\n  ")}`);
  }
}

const YMD = /^\d{4}-\d{2}-\d{2}$/;

/** The weekdays (1 to 7) the days `from` to `to` cover; a span of a week or more covers them all. */
function weekdaysBetween(from: string, to: string): Set<number> {
  const out = new Set<number>();
  const start = Date.parse(`${from}T00:00:00Z`);
  for (let t = start; t <= Date.parse(`${to}T00:00:00Z`) && out.size < 7; t += 86_400_000) {
    out.add(((new Date(t).getUTCDay() + 6) % 7) + 1);
  }
  return out;
}

function cancellationProblems(): string[] {
  const list = (data as { cancellations?: { from: string | null; to?: string | null; start?: string | null }[] }).cancellations ?? [];
  return list.flatMap((c, i) => {
    const where = `Отменена тренировка ${i + 1} (${c.from || "без дата"})`;
    if (!c.from || !YMD.test(c.from)) return [`${where}: изберете „От дата“.`];
    const to = c.to || c.from;
    if (!YMD.test(to)) return [`${where}: изберете „До дата“ от календара или я оставете празна.`];
    if (to < c.from) return [`${where}: „До дата“ ${to} трябва да е същият ден или след „От дата“.`];
    const start = c.start?.trim() ?? "";
    if (!start) return [];
    if (!HHMM.test(start)) return [`${where}: напишете часа като ЧЧ:ММ, например 19:00, или го оставете празен.`];
    const days = weekdaysBetween(c.from, to);
    const exists = data.classes.some((k) => k.start === start && days.has(Number(k.day)));
    return exists ? [] : [`${where}: в тези дни няма тренировка, която започва в ${start}. Проверете часа и датите.`];
  });
}
