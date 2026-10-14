import { ChapterHead } from "@/components/ChapterHead";
import { LeadForm } from "@/components/LeadForm";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";

/** The sign-up: a paper-deep band, the offer's plain lines on the left, ruled fields on the right. */
export function SignUpBand({ locale }: { locale: Locale }) {
  const c = homeContent[locale].signUp;
  const addr = dojo.address[locale];

  return (
    <section id="zapishi-se" className="bg-washi-2 py-[var(--major)]" aria-labelledby="signup">
      <div className="container-x">
        <ChapterHead id="signup" title={c.title} />

        <div className="mt-[var(--s-7)] grid gap-12 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-4">
            <p className="text-lead text-ink-soft">{c.text}</p>

            <ul className="mt-8 border-t border-rule font-ui">
              {c.objections.map((line) => (
                <li key={line} className="border-b border-rule py-2.5">
                  {line}
                </li>
              ))}
            </ul>

            <div className="mt-8 font-ui">
              <p>
                {addr.city}, {addr.street}
              </p>
              <p className="mt-1">
                {c.callLead}{" "}
                <a href={dojo.phoneHref} className="inline-block whitespace-nowrap py-2 font-semibold text-ai underline underline-offset-4">
                  {dojo.phone}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <LeadForm locale={locale} kind="free-training" />
          </div>
        </div>
      </div>
    </section>
  );
}
