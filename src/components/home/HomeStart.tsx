import { landingCopy } from "@/content/landing";
import type { Locale } from "@/lib/site";
import { Go } from "../v25/Go";

/** How you start: four numbered stations on one line, the sign-up beside the heading. */
export function HomeStart({ locale }: { locale: Locale }) {
  const c = landingCopy[locale];
  return (
    <section className="sec bl start" aria-labelledby="h-start">
      <div className="sh">
        <h2 id="h-start">{c.startTitle}</h2>
        <div className="side">
          <Go locale={locale} />
        </div>
      </div>
      <ol className="track rvl">
        {c.steps.map((s, i) => (
          <li key={s.title}>
            <span className="n" aria-hidden="true">
              {i + 1}
            </span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
