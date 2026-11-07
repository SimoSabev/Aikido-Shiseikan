import { faq } from "@/content/faq";
import type { PageKind } from "@/content/pages";
import { schedule } from "@/content/schedule";
import type { Post } from "@/lib/posts";
import { summary } from "@/lib/posts";
import type { Locale } from "@/lib/site";
import { SITE_URL, absoluteUrl, dojo, localePath } from "@/lib/site";
import { socialLinks } from "./ContactCard";

type Props =
  | { locale: Locale; kind: "post"; post: Post; path?: never }
  | { locale: Locale; kind: PageKind; path: string; post?: never };

const DAY_URI = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const ORG_ID = `${SITE_URL}/#dojo`;

function dojoEntity(locale: Locale) {
  const addr = dojo.address[locale];
  return {
    "@type": ["SportsActivityLocation", "SportsClub"],
    "@id": ORG_ID,
    name: locale === "bg" ? dojo.name : dojo.nameEn,
    alternateName: [dojo.nameEn, dojo.legalBrand],
    url: SITE_URL,
    logo: `${SITE_URL}/media/brand/logo.png`,
    image: `${SITE_URL}/media/photos/hero-throw-bw-1.jpg`,
    telephone: dojo.phone,
    email: dojo.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: addr.street,
      addressLocality: addr.city,
      addressCountry: dojo.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: dojo.geo.lat, longitude: dojo.geo.lng },
    hasMap: dojo.mapsUrl,
    sport: "Aikido",
    foundingDate: String(dojo.foundedYear),
    memberOf: { "@type": "SportsOrganization", name: dojo.affiliation },
    founder: { "@type": "Person", name: dojo.headInstructor[locale] },
    sameAs: socialLinks.map((s) => s.href),
    openingHoursSpecification: schedule.map((s) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${DAY_URI[s.day]}`,
      opens: s.start,
      closes: s.end,
    })),
  };
}

function breadcrumb(locale: Locale, items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(localePath(locale, it.path)),
    })),
  };
}

/** The same questions and answers the visitor reads on /free-training (src/content/faq.ts). */
function faqPage(locale: Locale) {
  return {
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: faq[locale].map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function JsonLd(props: Props) {
  const { locale } = props;
  const home = locale === "bg" ? "Начало" : "Home";
  const graph: object[] = [];

  if (props.kind === "post") {
    const { post } = props;
    graph.push(
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: summary(post, 200),
        datePublished: post.published,
        dateModified: post.updated,
        inLanguage: "bg",
        image: post.cover ? `${SITE_URL}${post.cover}` : undefined,
        mainEntityOfPage: absoluteUrl(`/post/${post.slug}`),
        author: { "@type": "Organization", "@id": ORG_ID, name: dojo.name },
        publisher: { "@id": ORG_ID },
      },
      breadcrumb("bg", [
        { name: home, path: "/" },
        { name: "Новини", path: "/новини" },
        { name: post.title, path: `/post/${post.slug}` },
      ]),
    );
  } else if (props.kind === "home") {
    graph.push(dojoEntity(locale), {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Aikidoshiseikan",
      url: SITE_URL,
      inLanguage: ["bg", "en"],
      publisher: { "@id": ORG_ID },
    });
  } else {
    graph.push({ "@type": "WebPage", url: absoluteUrl(localePath(locale, props.path)), isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": ORG_ID } });
    if (props.kind === "schedule" || props.kind === "contacts") graph.push(dojoEntity(locale));
    if (props.kind === "free-training") graph.push(faqPage(locale));
  }

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
