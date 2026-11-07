import data from "./data/schedule.json";

const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;
const GROUPS = new Set(["kids", "adults", "mixed"]);
const DAYS = ["понеделник", "вторник", "сряда", "четвъртък", "петък", "събота", "неделя"];

/**
 * Fails the build when src/content/data/schedule.json (edited in the admin) holds a class the
 * site cannot show: a weekday outside 1 to 7, a time not written HH:MM, an end not after the
 * start, an unknown group, or two classes starting on the same day at the same time (that pair
 * is the `?slot=` id of the sign-up form). The messages are in Bulgarian, for the owner, and name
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
  if (problems.length) {
    throw new Error(`Програмата (админ, „Програма“; файл src/content/data/schedule.json) има грешка:\n  ${problems.join("\n  ")}`);
  }
}
