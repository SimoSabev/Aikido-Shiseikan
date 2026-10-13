import Link from "next/link";
import { notFound } from "next/navigation";
import { concepts } from "@/components/lab/concepts";

export const metadata = { robots: { index: false, follow: false } };

/** Dev-only picker for the four home-page concepts. In production it 404s unless LAB=1 at build. */
export default function LabIndexPage() {
  if (process.env.NODE_ENV === "production" && process.env.LAB !== "1") notFound();

  return (
    <div className="container-x pb-[var(--section)] pt-[calc(var(--header-h)+3rem)]">
      <h1 className="text-h1">Макети за началната страница</h1>
      <p className="mt-5 max-w-[58ch] text-lead text-ink-soft">Четири различни начина да се подреди една и съща страница. Не са публични и не се индексират.</p>
      <ol className="mt-14 divide-y divide-ink/15 border-y border-ink/15">
        {concepts.map((c, i) => (
          <li key={c.slug}>
            <Link href={`/lab/${c.slug}`} className="group grid gap-3 py-8 transition-colors duration-150 hover:bg-white md:grid-cols-12 md:items-baseline md:gap-8 md:px-4">
              <span className="font-display text-[2.4rem] font-semibold leading-none text-ai tabular-nums md:col-span-1">{i + 1}</span>
              <span className="font-display text-h2 md:col-span-4">{c.name}</span>
              <span className="max-w-[52ch] text-ink-soft md:col-span-7">{c.idea}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
