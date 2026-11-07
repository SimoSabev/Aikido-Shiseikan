import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "./fonts";
import { ROOT_METADATA, ROOT_VIEWPORT } from "./root-config";
import { NotFoundDocument } from "./NotFoundDocument";
import { NotFoundView } from "@/components/NotFoundView";
import { SiteShell } from "@/components/SiteShell";
import { FLAGS_SCRIPT } from "@/lib/flags-script";

export const metadata: Metadata = ROOT_METADATA;
export const viewport: Viewport = ROOT_VIEWPORT;
/** Rendered per request, so the server knows the missing path and writes the page in its language. */
export const dynamic = "force-dynamic";

/**
 * Every 404 of the site (experimental.globalNotFound): a path no page has, a missing post, and
 * the admin when it is off. The site has two root layouts ((bg) and (en)), so without this file a
 * 404 streamed an empty error document. The page in both languages goes to the client document,
 * which picks the one for the path (/en/* is English).
 */
export default function GlobalNotFound() {
  return (
    <NotFoundDocument
      className={fontVariables}
      flags={FLAGS_SCRIPT}
      pages={{
        bg: (
          <SiteShell locale="bg">
            <NotFoundView locale="bg" />
          </SiteShell>
        ),
        en: (
          <SiteShell locale="en">
            <NotFoundView locale="en" />
          </SiteShell>
        ),
      }}
    />
  );
}
