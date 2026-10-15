import { Minus, Plus } from "@phosphor-icons/react/dist/ssr";
import { ChapterHead } from "@/components/ChapterHead";
import { homeContent } from "@/content/home";
import { faq } from "@/content/faq";
import type { Locale } from "@/lib/site";

/** Native details elements: no script, answers from confirmed lines only (src/content/faq.ts). */
export function FaqSection({ locale, className = "pb-[var(--section)]" }: { locale: Locale; className?: string }) {
  return (
    <section className={className} aria-labelledby="faq">
      <div className="container-x">
        <ChapterHead id="faq" title={homeContent[locale].faqTitle} />
        <div className="mt-[var(--s-7)] max-w-[52rem] border-t border-rule">
          {faq[locale].map((item) => (
            <details key={item.id} className="group border-b border-rule">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-[1.25rem] font-medium leading-snug tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus size={22} weight="light" aria-hidden className="flex-none text-ink-soft group-open:hidden" />
                <Minus size={22} weight="light" aria-hidden className="hidden flex-none text-ink-soft group-open:block" />
              </summary>
              <p className="max-w-[62ch] pb-6 pr-10 text-ink-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
