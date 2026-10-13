import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import { Concept1Hall } from "@/components/lab/Concept1Hall";
import { Concept2Week } from "@/components/lab/Concept2Week";
import { Concept3FirstClass } from "@/components/lab/Concept3FirstClass";
import { Concept4Editorial } from "@/components/lab/Concept4Editorial";
import type { ConceptSlug } from "@/components/lab/concepts";
import { concepts } from "@/components/lab/concepts";

export const metadata = { robots: { index: false, follow: false } };
export const dynamicParams = false;

const views: Record<ConceptSlug, ComponentType> = {
  hall: Concept1Hall,
  week: Concept2Week,
  "first-class": Concept3FirstClass,
  editorial: Concept4Editorial,
};

export function generateStaticParams() {
  return concepts.map((c) => ({ concept: c.slug }));
}

/** Dev-only: one concept as a full home page. In production it 404s unless LAB=1 at build. */
export default async function LabConceptPage({ params }: { params: Promise<{ concept: string }> }) {
  if (process.env.NODE_ENV === "production" && process.env.LAB !== "1") notFound();
  const { concept } = await params;
  const View = views[concept as ConceptSlug];
  if (!View) notFound();
  return <View />;
}
