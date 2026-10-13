import "server-only";
import type { Metadata } from "next";
import { ogImages } from "@/content/og";
import type { PageDef } from "@/content/pages";
import { findPage, pages } from "@/content/pages";
import type { Post } from "./posts";
import { getPost, getPosts, summary } from "./posts";
import { buildMetadata } from "./seo";
import type { Locale } from "./site";

export type Resolved = { type: "page"; page: PageDef } | { type: "post"; post: Post };

/**
 * Posts exist only in Bulgarian (Wix served /en/post/* as 404); EN requests for
 * them are 301-redirected to the BG URL in next.config.
 */
export function resolve(locale: Locale, path: string): Resolved | null {
  const page = findPage(path, locale);
  if (page) return { type: "page", page };
  const postMatch = locale === "bg" ? path.match(/^\/post\/([^/]+)$/) : null;
  if (postMatch) {
    const post = getPost(postMatch[1]);
    if (post) return { type: "post", post };
  }
  return null;
}

/** Static params for the optional catch-all `[[...slug]]`. */
export function staticParams(locale: Locale): { slug: string[] }[] {
  const pagePaths = pages.filter((p) => p.locales.includes(locale)).map((p) => p.path);
  const postPaths = locale === "bg" ? getPosts().map((p) => `/post/${p.slug}`) : [];
  return [...pagePaths, ...postPaths].map((path) => ({
    slug: path === "/" ? [] : path.slice(1).split("/"),
  }));
}

export function metadataFor(locale: Locale, resolved: Resolved): Metadata {
  if (resolved.type === "post") {
    const { post } = resolved;
    return buildMetadata({
      locale,
      path: `/post/${post.slug}`,
      title: `${post.title} | Aikidoshiseikan`,
      description: summary(post, 158),
      locales: ["bg"],
      image: post.cover || undefined,
      type: "article",
      publishedTime: post.published,
      modifiedTime: post.updated,
    });
  }
  const { page } = resolved;
  const meta = page.meta[locale] ?? page.meta.bg!;
  return buildMetadata({
    locale,
    path: page.path,
    title: meta.title,
    description: meta.description,
    locales: page.locales,
    noindex: page.noindex,
    // The share images carry a Bulgarian tagline, so only the BG pages use them.
    image: locale === "bg" ? ogImages[page.path] : undefined,
  });
}
