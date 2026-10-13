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

export function ContactCard({ locale }: Props) {
  const l = labels[locale];
  const addr = dojo.address[locale];
  return (
    <address className="reveal not-italic rounded-[var(--radius-l)] bg-ink p-8 text-white">
      <dl className="space-y-6">
        <div>
          <dt className="text-sm font-semibold text-tide-light">{l.address}</dt>
          <dd className="mt-2 text-lg">
            {addr.city}, {addr.street}
            <a href={dojo.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 block text-sm text-tide-light underline underline-offset-4">
              {l.directions}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-sm font-semibold text-tide-light">{l.email}</dt>
          <dd className="mt-2 text-lg">
            <a href={`mailto:${dojo.email}`} className="break-all hover:text-tide-light">
              {dojo.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-sm font-semibold text-tide-light">{l.phone}</dt>
          <dd className="mt-2 text-lg">
            <a href={dojo.phoneHref} className="hover:text-tide-light">
              {dojo.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-sm font-semibold text-tide-light">{l.social}</dt>
          <dd className="mt-3 flex gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-[var(--radius-m)] px-4 text-sm ring-1 ring-white/25 transition-colors duration-150 hover:bg-white hover:text-ink"
              >
                {s.name}
              </a>
            ))}
          </dd>
        </div>
      </dl>
    </address>
  );
}
