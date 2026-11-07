/**
 * The dojo's partners, in the order and with the links of the Wix /спонсори page.
 * Logos live in public/media/partners/<logo>.png at their own sizes.
 */
export interface Partner {
  name: string;
  href: string;
  logo: string;
  width: number;
  height: number;
}

export const partners: readonly Partner[] = [
  { name: "Top Rent-a-Car", href: "https://toprentacar.bg/", logo: "top-rent-a-car", width: 640, height: 326 },
  { name: "Бул Имот", href: "https://bulimot.imot.bg/", logo: "bul-imot", width: 640, height: 272 },
  { name: "Силекс Арт", href: "https://www.silexart.com/", logo: "silex-art", width: 640, height: 430 },
  { name: "Plasico IT Superstore", href: "https://plasico.bg/", logo: "plasico", width: 640, height: 251 },
  { name: "Enterpryze Consulting", href: "https://enterpryzeconsulting.com/", logo: "enterpryze-consulting", width: 640, height: 349 },
  { name: "ПИАР Петров Строй", href: "https://www.facebook.com/prpetrovstroy/", logo: "pr-petrov-stroy", width: 640, height: 348 },
  { name: "Brevco", href: "https://brevcoservices.com/", logo: "brevco", width: 640, height: 279 },
  { name: "Fly Ticket", href: "https://www.fly-ticket.com", logo: "fly-ticket", width: 357, height: 234 },
  { name: "Click & Rent", href: "https://clickandrent.bg/", logo: "click-and-rent", width: 640, height: 342 },
];
