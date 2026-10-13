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

const row = "grid gap-1 border-b border-ink/15 py-4 sm:grid-cols-[8rem_1fr] sm:gap-5";
const link = "inline-flex min-h-11 items-center font-semibold text-ai underline underline-offset-4";

/** Contact facts as a ruled list on the light ground (no dark card). */
export function ContactCard({ locale }: Props) {
  const l = labels[locale];
  const addr = dojo.address[locale];
  return (
    <address className="not-italic">
      <dl className="border-t border-ink/25">
        <div className={row}>
          <dt className="font-semibold text-ink-soft">{l.address}</dt>
          <dd>
            {addr.city}, {addr.street}
            <span className="block">
              <a href={dojo.mapsUrl} target="_blank" rel="noopener noreferrer" className={link}>
                {l.directions}
              </a>
            </span>
          </dd>
        </div>
        <div className={row}>
          <dt className="font-semibold text-ink-soft">{l.phone}</dt>
          <dd>
            <a href={dojo.phoneHref} className={`${link} whitespace-nowrap`}>
              {dojo.phone}
            </a>
          </dd>
        </div>
        <div className={row}>
          <dt className="font-semibold text-ink-soft">{l.email}</dt>
          <dd>
            <a href={`mailto:${dojo.email}`} className={`${link} break-all`}>
              {dojo.email}
            </a>
          </dd>
        </div>
        <div className={row}>
          <dt className="font-semibold text-ink-soft">{l.social}</dt>
          <dd className="flex flex-wrap gap-x-6">
            {socialLinks.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
                {s.name}
              </a>
            ))}
          </dd>
        </div>
      </dl>
    </address>
  );
}
