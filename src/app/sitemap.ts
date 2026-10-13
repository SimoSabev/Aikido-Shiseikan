import type { MetadataRoute } from "next";
import { pages } from "@/content/pages";
import { getPosts } from "@/lib/posts";
import { absoluteUrl, localePath } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pageEntries: MetadataRoute.Sitemap = pages
    .filter((p) => !p.noindex)
    .flatMap((p) =>
      p.locales.map((locale) => {
        const languages: Record<string, string> = {};
        for (const l of p.locales) languages[l === "bg" ? "bg-BG" : "en-US"] = absoluteUrl(localePath(l, p.path));
        return {
          url: absoluteUrl(localePath(locale, p.path)),
          changeFrequency: p.kind === "home" || p.kind === "news" ? ("weekly" as const) : ("monthly" as const),
          priority: p.kind === "home" ? 1 : p.kind === "schedule" || p.kind === "free-training" ? 0.9 : 0.6,
          alternates: { languages },
        };
      }),
    );

  const postEntries: MetadataRoute.Sitemap = getPosts().map((post) => ({
    url: absoluteUrl(`/post/${post.slug}`),
    lastModified: new Date(post.updated),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...pageEntries, ...postEntries];
}
