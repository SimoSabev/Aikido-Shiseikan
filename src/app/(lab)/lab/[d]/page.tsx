import { notFound } from "next/navigation";
import { LabA } from "@/components/lab/LabA";
import { LabB } from "@/components/lab/LabB";
import { LabC } from "@/components/lab/LabC";

const DIRECTIONS = { a: LabA, b: LabB, c: LabC } as const;

export function generateStaticParams() {
  return process.env.LAB === "1" ? Object.keys(DIRECTIONS).map((d) => ({ d })) : [];
}

export const dynamicParams = false;

export default async function LabPage({ params }: { params: Promise<{ d: string }> }) {
  const { d } = await params;
  const Direction = DIRECTIONS[d as keyof typeof DIRECTIONS];
  if (process.env.LAB !== "1" || !Direction) notFound();
  return <Direction />;
}
