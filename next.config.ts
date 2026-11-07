import type { NextConfig } from "next";
import { legacyRedirects } from "./src/content/redirects";

const isProd = process.env.NODE_ENV === "production";

/**
 * Static-render friendly CSP (no nonces, so every page stays prerendered). 'unsafe-inline' scripts
 * cover Next's inline bootstrap and the JSON-LD; the only frame is the OpenStreetMap embed that
 * /контакти loads after a click. Production only: the dev server's HMR needs eval and websockets.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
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

const productionHeaders = isProd
  ? [
      { key: "Content-Security-Policy", value: csp },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
    ]
  : [];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // A separate build folder lets parallel local checks run side by side (NEXT_DIST_DIR=.next-a).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  trailingSlash: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [480, 768, 1080, 1440, 1920, 2560],
    qualities: [75, 85],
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
    ];
  },
};

export default nextConfig;
