import type { NextConfig } from "next";
import { legacyRedirects } from "./src/content/redirects";
import { assertValidContent } from "./src/content/data-check";
import { assertValidSchedule } from "./src/content/schedule-check";
import { IMAGE_WIDTHS } from "./src/lib/image-config";

const isProd = process.env.NODE_ENV === "production";

// A class, contact, question or sponsor the site cannot show (edited in the admin) stops the
// build and the dev server here, with the list of problems, before any page renders.
assertValidSchedule();
assertValidContent();

/**
 * Static-render friendly CSP (no nonces, so every page stays prerendered). 'unsafe-inline' scripts
 * cover Next's inline bootstrap and the JSON-LD; no page has an inline event handler, so
 * `script-src-attr 'none'` refuses any (an injected onerror= cannot run). The only frame is the
 * OpenStreetMap embed that /контакти loads after a click. Production only: the dev server's HMR
 * needs eval and websockets.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src https://www.openstreetmap.org",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

/**
 * The content admin (/keystatic, docs/ADMIN.md) in GitHub mode talks to api.github.com from the
 * browser and shows GitHub avatars, so it gets its own policy; the public pages keep `csp`.
 */
const adminCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://avatars.githubusercontent.com https://raw.githubusercontent.com",
  "font-src 'self' data:",
  "connect-src 'self' https://api.github.com",
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://github.com",
  "frame-ancestors 'none'",
].join("; ");

/**
 * Files the admin uploads into posts, when opened on their own: an SVG (or anything else) there
 * renders sandboxed, with no script, so a crafted upload cannot act as this site.
 */
const uploadCsp = "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; sandbox";

/** Every path except the admin and its API. */
const PUBLIC_PATHS = "/((?!keystatic|api/keystatic).*)";

const productionHeaders = isProd
  ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }]
  : [];

const adminHeaders = [
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
  { key: "Cache-Control", value: "no-store" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // A separate build folder lets parallel local checks run side by side (NEXT_DIST_DIR=.next-a).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  trailingSlash: false,
  // Two root layouts ((bg), (en)): a full 404 document comes from src/app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  images: {
    formats: ["image/avif", "image/webp"],
    // Shared with the post figures, which build their srcset by hand (src/lib/posts.ts).
    deviceSizes: [...IMAGE_WIDTHS],
    qualities: [75, 85],
    // The optimizer resizes only the site's own media, never another path or a query.
    localPatterns: [{ pathname: "/media/**", search: "" }],
  },
  async redirects() {
    // Every URL the Wix site ever exposed keeps resolving (301) — see docs/wix-audit.
    return legacyRedirects.map(({ from, to }) => ({
      source: encodeURI(from),
      destination: encodeURI(to),
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      // The imported Wix files and the v25 set are fixed: a changed picture must get a new file name.
      // So browsers may keep them for a year. Listed after /media, so these two win for their folders.
      ...["/media/wix/:path*", "/media/v25/:path*"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      })),
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          ...productionHeaders,
        ],
      },
      ...(isProd
        ? [
            {
              source: PUBLIC_PATHS,
              headers: [
                { key: "Content-Security-Policy", value: csp },
                // No other site's window keeps a handle on ours (the admin's GitHub sign-in is not a public path).
                { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
              ],
            },
          ]
        : []),
      // After the public CSP, so this one replaces it for the uploads (the last match wins).
      { source: "/media/posts/:path*", headers: [{ key: "Content-Security-Policy", value: uploadCsp }] },
      {
        source: "/keystatic/:path*",
        headers: [...adminHeaders, ...(isProd ? [{ key: "Content-Security-Policy", value: adminCsp }] : [])],
      },
      { source: "/api/keystatic/:path*", headers: adminHeaders },
    ];
  },
};

export default nextConfig;
