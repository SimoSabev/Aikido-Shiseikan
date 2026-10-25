import { BookingForm } from "@/components/booking/BookingForm";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";
import { FirstSteps } from "./FirstSteps";

/**
 * The sign-up on a solid band of the logo's deep blue: the title and what happens next in white on
 * the left, the form on a white card on the right. Phones: title, then the form at once, then what
 * happens next and the phone. The hero button and every class link land here.
 */
export function SignUpBand({ locale }: { locale: Locale }) {
  const c = homeContent[locale].signUp;

  return (
    <section id="zapishi-se" className="scroll-mt-24 bg-band py-[var(--section)] text-on-band" aria-labelledby="signup">
      <div className="container-x grid gap-x-16 gap-y-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
        <div className="lg:col-span-5">
          <h2 id="signup" className="max-w-[16ch] text-h2">
            {c.title}
          </h2>
          <p className="mt-4 text-on-band-soft">{c.lead}</p>
        </div>
        <div className="rounded-[var(--radius-s)] bg-card p-5 text-ink sm:p-8 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <BookingForm locale={locale} kind="free-training" />
        </div>
        <div className="lg:col-span-5">
          <FirstSteps locale={locale} onBand />
          <p className="mt-6 text-on-band-soft">
            {c.callLead}{" "}
            <a href={dojo.phoneHref} className="inline-flex min-h-11 items-center whitespace-nowrap font-semibold text-on-band underline underline-offset-4">
              {dojo.phone}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
