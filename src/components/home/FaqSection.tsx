import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import { homeContent } from "@/content/home";
import { faq } from "@/content/faq";
import type { Locale } from "@/lib/site";

/** Native details elements: no script, answers from confirmed lines only (src/content/faq.ts). */
export function FaqSection({ locale }: { locale: Locale }) {
  const title = homeContent[locale].faqTitle;

  return (
    <section className="py-[var(--section)]" aria-labelledby="faq">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <h2 id="faq" className="text-h2 lg:col-span-4">
          {title}
        </h2>
        <div className="border-t border-ink/25 lg:col-span-8">
          {faq[locale].map((item) => (
            <details key={item.id} className="group border-b border-ink/15">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-3 text-[1.05rem] font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <CaretDown
                  size={20}
                  weight="bold"
                  aria-hidden
                  className="flex-none text-ink-soft transition-transform duration-200 ease-[var(--ease-out)] group-open:rotate-180"
                />
              </summary>
              <p className="max-w-[62ch] pb-5 pr-10 text-ink-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
