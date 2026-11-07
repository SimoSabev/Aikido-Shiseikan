import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { adminEnabledFor } from "@/lib/admin";
import KeystaticApp from "./keystatic/keystatic";

export const metadata: Metadata = {
  title: "Шисейкан: администрация",
  robots: { index: false, follow: false },
};

/**
 * Its own root document: the admin carries none of the site's CSS, fonts or shell.
 * Without the admin (src/lib/admin.ts) the whole path answers 404, and so does a request whose
 * Host is not a local name in development (it blocks DNS rebinding to the unauthenticated local admin).
 */
export default async function AdminLayout({ children }: { children: ReactNode }) {
  const host = (await headers()).get("host");
  if (!adminEnabledFor(host)) notFound();
  return (
    <html lang="bg">
      <body>
        <KeystaticApp />
        {children}
      </body>
    </html>
  );
}
