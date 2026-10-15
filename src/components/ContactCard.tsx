import { linkClass } from "./ui";
import type { Locale } from "@/lib/site";
import { dojo } from "@/lib/site";

type Props = { locale: Locale };

const labels = {
  bg: { address: "Адрес", email: "Имейл", phone: "Телефон", social: "Социални медии", directions: "Упътване" },
  en: { address: "Address", email: "Email", phone: "Phone", social: "Social media", directions: "Directions" },
} as const;

export const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/groups/46210916707/" },
  { name: "Instagram", href: "https://www.instagram.com/aikidoshiseikan/" },
] as const;

const row = "grid gap-1 border-b border-rule py-4 sm:grid-cols-[8rem_1fr] sm:gap-5";
const term = "font-ui text-ink-soft";

/** Contact facts as a ruled list on the paper ground. */
export function ContactCard({ locale }: Props) {
  const l = labels[locale];
  const addr = dojo.address[locale];
  return (
    <address className="not-italic">
      <dl className="border-t border-sumi">
        <div className={row}>
          <dt className={term}>{l.address}</dt>
          <dd>
            {addr.city}, {addr.street}
            <span className="block">
              <a href={dojo.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {l.directions}
              </a>
            </span>
          </dd>
        </div>
        <div className={row}>
          <dt className={term}>{l.phone}</dt>
          <dd>
            <a href={dojo.phoneHref} className={`${linkClass} whitespace-nowrap`}>
              {dojo.phone}
            </a>
          </dd>
        </div>
        <div className={row}>
          <dt className={term}>{l.email}</dt>
          <dd>
            <a href={`mailto:${dojo.email}`} className={`${linkClass} break-all`}>
              {dojo.email}
            </a>
          </dd>
        </div>
        <div className={row}>
          <dt className={term}>{l.social}</dt>
          <dd className="flex flex-wrap gap-x-6">
            {socialLinks.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {s.name}
              </a>
            ))}
          </dd>
        </div>
      </dl>
    </address>
  );
}
