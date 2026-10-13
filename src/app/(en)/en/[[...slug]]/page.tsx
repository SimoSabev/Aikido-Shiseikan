import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageView } from "@/components/PageView";
import { metadataFor, resolve, staticParams } from "@/lib/routes";
import { decodeSegments } from "@/lib/seo";

const LOCALE = "en" as const;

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
