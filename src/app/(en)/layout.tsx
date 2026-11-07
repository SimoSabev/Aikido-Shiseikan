import type { Metadata, Viewport } from "next";
import "../globals.css";
import { RootShell } from "../RootShell";
import { ROOT_METADATA, ROOT_VIEWPORT } from "../root-config";

export const metadata: Metadata = ROOT_METADATA;
export const viewport: Viewport = ROOT_VIEWPORT;

export default function EnRootLayout({ children }: LayoutProps<"/">) {
  return <RootShell locale="en">{children}</RootShell>;
}
