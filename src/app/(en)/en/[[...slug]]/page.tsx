import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageView } from "@/components/PageView";
import { metadataFor, resolve, staticParams } from "@/lib/routes";
import { decodeSegments } from "@/lib/seo";

const LOCALE = "en" as const;

/**
 * Only the listed pages and posts exist: any other path misses the route, so Next answers it with
 * the full 404 document (src/app/global-not-found.tsx). A notFound() from here streamed an empty one.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return staticParams(LOCALE);
}

export async function generateMetadata({ params }: PageProps<"/en/[[...slug]]">): Promise<Metadata> {
  const { slug } = await params;
  const resolved = resolve(LOCALE, decodeSegments(slug));
  return resolved ? metadataFor(LOCALE, resolved) : {};
}

export default async function Page({ params }: PageProps<"/en/[[...slug]]">) {
  const { slug } = await params;
  const resolved = resolve(LOCALE, decodeSegments(slug));
  if (!resolved) notFound();
  return <PageView locale={LOCALE} resolved={resolved} />;
}
