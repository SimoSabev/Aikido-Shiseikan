import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import type { Locale } from "@/lib/site";

type Props = { locale: Locale };

/** Partners, in the order and with the links of the Wix /спонсори page. */
const partners = [
  { name: "Top Rent-a-Car", href: "https://toprentacar.bg/", logo: "top-rent-a-car", w: 640, h: 326 },
  { name: "Бул Имот", href: "https://bulimot.imot.bg/", logo: "bul-imot", w: 640, h: 272 },
  { name: "Силекс Арт", href: "https://www.silexart.com/", logo: "silex-art", w: 640, h: 430 },
  { name: "Plasico IT Superstore", href: "https://plasico.bg/", logo: "plasico", w: 640, h: 251 },
  { name: "Enterpryze Consulting", href: "https://enterpryzeconsulting.com/", logo: "enterpryze-consulting", w: 640, h: 349 },
  { name: "ПИАР Петров Строй", href: "https://www.facebook.com/prpetrovstroy/", logo: "pr-petrov-stroy", w: 640, h: 348 },
  { name: "Brevco", href: "https://brevcoservices.com/", logo: "brevco", w: 640, h: 279 },
  { name: "Fly Ticket", href: "http://www.fly-ticket.com", logo: "fly-ticket", w: 357, h: 234 },
  { name: "Click & Rent", href: "https://clickandrent.bg/", logo: "click-and-rent", w: 640, h: 342 },
] as const;

const copy = {
  bg: {
    eyebrow: "Спонсори",
    title: "Нашите партньори",
    lead: "Благодарим на партньорите, които подкрепят тренировките, семинарите и пътуванията на нашите ученици.",
  },
  en: {
    eyebrow: "Sponsors",
    title: "Our partners",
    lead: "Thank you to the partners who support our training, seminars and our students’ travel.",
  },
} as const;

export function SponsorsPage({ locale }: Props) {
  const c = copy[locale];
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
      <section className="pb-[var(--section)]">
        <ul className="container-x grid grid-cols-2 gap-3 md:grid-cols-3">
          {partners.map((p) => (
            <li key={p.logo}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="group grid aspect-[3/2] place-items-center rounded-[var(--radius-m)] bg-white p-8 ring-1 ring-ink/6 transition-[box-shadow] duration-200 ease-[var(--ease-out)] hover:ring-tide/40"
              >
                <Image
                  src={`/media/partners/${p.logo}.png`}
                  alt={p.name}
                  width={p.w}
                  height={p.h}
                  sizes="(min-width: 768px) 25vw, 45vw"
                  className="max-h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
