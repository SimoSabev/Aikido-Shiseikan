import type { Metadata } from "next";
import type { Locale } from "./site";
import { SITE_URL, localePath } from "./site";

/** The default share image (1200x630, like every image in public/media/og). */
const OG_IMAGE = { url: "/media/brand/og.jpg", width: 1200, height: 630 } as const;

export interface OgImage {
  url: string;
  width?: number;
  height?: number;
}

interface BuildArgs {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  /** Locales in which this exact path exists (drives hreflang). */
  locales: readonly Locale[];
  noindex?: boolean;
  /** Share image with its pixel size when known; the default og.jpg otherwise. */
  image?: OgImage;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

/** Wix-compatible canonical: https://www.aikidoshiseikan.com/<path> (no trailing slash). */
function canonical(locale: Locale, path: string): string {
  const p = localePath(locale, path);
  return p === "/" ? SITE_URL : `${SITE_URL}${encodeURI(p)}`;
}

export function buildMetadata(args: BuildArgs): Metadata {
  const { locale, path, title, description, locales, noindex, type = "website" } = args;
  const image = args.image ?? OG_IMAGE;
  const languages: Record<string, string> = {};
  if (locales.includes("bg")) {
    languages["bg-BG"] = canonical("bg", path);
    languages["x-default"] = canonical("bg", path);
  }
  if (locales.includes("en")) languages["en-US"] = canonical("en", path);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: canonical(locale, path), languages },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type,
      url: canonical(locale, path),
      siteName: "Aikidoshiseikan",
      title,
      description,
      locale: locale === "bg" ? "bg_BG" : "en_US",
      alternateLocale: locales.length > 1 ? [locale === "bg" ? "en_US" : "bg_BG"] : undefined,
      images: [{ url: image.url, width: image.width, height: image.height }],
      ...(type === "article" ? { publishedTime: args.publishedTime, modifiedTime: args.modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

/** Next may hand us percent-encoded Cyrillic segments; normalise to decoded form. */
export function decodeSegments(slug: string[] | undefined): string {
  if (!slug || slug.length === 0) return "/";
  return "/" + slug.map((s) => {
    try {
      return decodeURIComponent(s);
    } catch {
      return s;
    }
  }).join("/");
}
