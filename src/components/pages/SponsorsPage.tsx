import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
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
    photoAlt: "Мъж в хакама хвърля партньор пред оранжевата завеса",
    seminarLead: "Организацията на летния семинар през 2026 г. беше подкрепена от Бул Имот, Brevco, Силекс Арт, Plasico IT Superstore, Top Rent-a-Car и ПИАР Петров Строй.",
    seminarLink: "Прочетете за семинара",
    logoOf: "Лого на",
    list: "Партньори на доджото",
  },
  en: {
    title: "Our partners",
    lead: "Thank you to the partners who support the dojo and the seminars we organise.",
    photoAlt: "A man in hakama throws a partner in front of the orange curtain",
    seminarLead: "The 2026 summer seminar was supported by Bul Imot, Brevco, Silex Art, Plasico IT Superstore, Top Rent-a-Car and PR Petrov Stroy.",
    seminarLink: "Read about the seminar (BG)",
    logoOf: "Logo of",
    list: "Partners of the dojo",
  },
} as const;

const SUMMER_POST = "/post/годишен-летен-семинар-по-айкидо-варна-българия";

export function SponsorsPage({ locale }: Props) {
  const c = copy[locale];
  return (
    <>
      <PageHero photo="adults-hakama-throw" alt={c.photoAlt} focus="object-[30%_50%]" title={c.title} lead={c.lead} />
      <section className="pb-14 md:pb-20" aria-label={c.list}>
        <ul className="container-x grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4">
          {partners.map((p) => (
            <li key={p.logo}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="group flex aspect-[3/2] items-center justify-center rounded-[var(--radius-m)] bg-white p-6 ring-1 ring-ink/10 transition-[box-shadow] duration-200 ease-[var(--ease-out)] hover:ring-ai/50 sm:p-8"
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
      </section>
      <section className="pb-[var(--section)]" aria-label={c.seminarLink}>
        <div className="container-x">
          <p className="max-w-[68ch] text-ink-soft">{c.seminarLead}</p>
          <Link href={SUMMER_POST} prefetch={false} className="mt-2 inline-flex min-h-11 items-center font-semibold text-ai underline underline-offset-4">
            {c.seminarLink}
          </Link>
        </div>
      </section>
    </>
  );
}
