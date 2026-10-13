import { Check, MapPin } from "@phosphor-icons/react/dist/ssr";
import { LeadForm } from "@/components/LeadForm";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";

/** The indigo sign-up band: objection lines, address and phone beside the form. */
export function SignUpBand({ locale }: { locale: Locale }) {
  const c = homeContent[locale].signUp;
  const addr = dojo.address[locale];

  return (
    <section id="zapishi-se" className="on-dark bg-ai py-[var(--section)] text-white" aria-labelledby="signup">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 id="signup" className="text-h2">
            {c.title}
          </h2>
          <p className="mt-5 text-lead text-white/90">{c.text}</p>

          <ul className="mt-8 space-y-3">
            {c.objections.map((line) => (
              <li key={line} className="flex items-start gap-3 text-white/95">
                <Check size={20} weight="bold" aria-hidden className="mt-1 flex-none text-sora" />
                {line}
              </li>
            ))}
          </ul>

          <div className="mt-10 space-y-1 text-white/90">
            <p className="flex items-start gap-3">
              <MapPin size={20} weight="regular" aria-hidden className="mt-1 flex-none text-sora" />
              <span>
                {addr.city}, {addr.street}
              </span>
            </p>
            <p className="pl-8">
              {c.callLead}{" "}
              <a href={dojo.phoneHref} className="inline-block whitespace-nowrap py-2 font-semibold text-white underline underline-offset-4">
                {dojo.phone}
              </a>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <LeadForm locale={locale} kind="free-training" />
        </div>
      </div>
    </section>
  );
}
