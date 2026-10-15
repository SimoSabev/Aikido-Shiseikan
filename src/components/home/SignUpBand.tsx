import { BookingForm } from "@/components/booking/BookingForm";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";
import { FirstSteps } from "./FirstSteps";

/**
 * The sign-up on the quieter paper: the title and what happens next on the left, the form on the
 * right, the phone as the other way in. The hero button and every class link land here.
 */
export function SignUpBand({ locale }: { locale: Locale }) {
  const c = homeContent[locale].signUp;

  return (
    <section id="zapishi-se" className="scroll-mt-24 border-t border-sumi bg-washi-2 py-[var(--section)]" aria-labelledby="signup">
      <div className="container-x grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="signup" className="max-w-[16ch] text-h2">
            {c.title}
          </h2>
          <p className="mt-4 text-ink-soft">{c.lead}</p>
          <FirstSteps locale={locale} className="mt-10" />
          <p className="mt-6">
            {c.callLead}{" "}
            <a href={dojo.phoneHref} className="inline-flex min-h-11 items-center whitespace-nowrap font-semibold text-ai underline underline-offset-4">
              {dojo.phone}
            </a>
          </p>
        </div>
        <div className="lg:col-span-7">
          <BookingForm locale={locale} kind="free-training" />
        </div>
      </div>
    </section>
  );
}
