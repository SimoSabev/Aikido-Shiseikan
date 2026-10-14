import Image from "next/image";
import { FreeClassLink } from "@/components/FreeClassLink";
import { PageHero } from "@/components/PageHero";
import { TextLink } from "@/components/TextLink";
import type { Locale } from "@/lib/site";

type Props = { locale: Locale };

/** Partners, in the order and with the links of the Wix /спонсори page. */
const partners = [
  { name: "Top Rent-a-Car", href: "https://toprentacar.bg/", logo: "top-rent-a-car" },
  { name: "Бул Имот", href: "https://bulimot.imot.bg/", logo: "bul-imot" },
  { name: "Силекс Арт", href: "https://www.silexart.com/", logo: "silex-art" },
  { name: "Plasico IT Superstore", href: "https://plasico.bg/", logo: "plasico" },
  { name: "Enterpryze Consulting", href: "https://enterpryzeconsulting.com/", logo: "enterpryze-consulting" },
  { name: "ПИАР Петров Строй", href: "https://www.facebook.com/prpetrovstroy/", logo: "pr-petrov-stroy" },
  { name: "Brevco", href: "https://brevcoservices.com/", logo: "brevco" },
  { name: "Fly Ticket", href: "http://www.fly-ticket.com", logo: "fly-ticket" },
  { name: "Click & Rent", href: "https://clickandrent.bg/", logo: "click-and-rent" },
] as const;

const copy = {
  bg: {
    title: "Нашите партньори",
    lead: "Благодарим на партньорите, които подкрепят доджото и семинарите, които организираме.",
    seminarLead: "Организацията на летния семинар през 2026 г. беше подкрепена от Бул Имот, Brevco, Силекс Арт, Plasico IT Superstore, Top Rent-a-Car и ПИАР Петров Строй.",
    seminarLink: "Прочетете за семинара",
    logoOf: "Лого на",
    list: "Партньори на доджото",
  },
  en: {
    title: "Our partners",
    lead: "Thank you to the partners who support the dojo and the seminars we organise.",
    seminarLead: "The 2026 summer seminar was supported by Bul Imot, Brevco, Silex Art, Plasico IT Superstore, Top Rent-a-Car and PR Petrov Stroy.",
    seminarLink: "Read about the seminar (BG)",
    logoOf: "Logo of",
    list: "Partners of the dojo",
  },
} as const;

const SUMMER_POST = "/post/годишен-летен-семинар-по-айкидо-варна-българия";

/** Logos in colour (they are the partners' marks) on card plates of one size, in a ruled grid. */
export function SponsorsPage({ locale }: Props) {
  const c = copy[locale];
  return (
    <>
      <PageHero title={c.title} lead={c.lead} isSplit />
      <section className="pb-[var(--major)]" aria-label={c.list}>
        <div className="container-x">
          <ul className="grid grid-cols-2 border-l border-t border-rule md:grid-cols-3">
            {partners.map((p) => (
              <li key={p.logo} className="border-b border-r border-rule">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="group flex aspect-[3/2] items-center justify-center bg-card p-6 transition-colors duration-200 ease-[var(--ease-out)] hover:bg-washi-2 sm:p-10"
                >
                  <span className="relative block h-full w-full">
                    <Image
                      src={`/media/partners/${p.logo}.png`}
                      alt={`${c.logoOf} ${p.name}`}
                      fill
                      sizes="(min-width: 1320px) 340px, (min-width: 768px) 26vw, 40vw"
                      className="object-contain"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-[var(--s-7)] max-w-[62ch]">
            <p className="text-ink-soft">{c.seminarLead}</p>
            <TextLink href={SUMMER_POST} prefetch={false} className="mt-2">
              {c.seminarLink}
            </TextLink>
          </div>
        </div>
      </section>
      <FreeClassLink locale={locale} />
    </>
  );
}
