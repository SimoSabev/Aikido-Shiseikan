import "server-only";
import data from "./data/schedule.json";

const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;
const GROUPS = new Set(["kids", "adults", "mixed"]);

/**
 * Fails the build when src/content/data/schedule.json (edited in the admin) holds a class the
 * site cannot show: a weekday outside 1 to 7, a time not written HH:MM, an end not after the
 * start, an unknown group, or two classes starting on the same day at the same time (that pair
 * is the `?slot=` id of the sign-up form). Server only, so it adds nothing to the page scripts.
 */
export function assertValidSchedule(): void {
  const seen = new Set<string>();
  const problems = data.classes.flatMap((c, i) => {
    const where = `class ${i + 1} (${c.day} ${c.start})`;
    const out: string[] = [];
    if (!/^[1-7]$/.test(String(c.day))) out.push(`${where}: day must be 1 to 7`);
    if (!HHMM.test(c.start) || !HHMM.test(c.end)) out.push(`${where}: times must be HH:MM`);
    else if (c.end <= c.start) out.push(`${where}: end ${c.end} is not after start ${c.start}`);
    if (!GROUPS.has(c.group)) out.push(`${where}: unknown group "${c.group}"`);
    const id = `${c.day}-${c.start}`;
    if (seen.has(id)) out.push(`${where}: a second class on the same day at the same time`);
    seen.add(id);
    return out;
  });
  if (problems.length) throw new Error(`src/content/data/schedule.json:\n  ${problems.join("\n  ")}`);
}
