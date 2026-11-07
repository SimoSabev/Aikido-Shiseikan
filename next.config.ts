import type { NextConfig } from "next";
import { legacyRedirects } from "./src/content/redirects";

const nextConfig: NextConfig = {
  // A separate build folder lets parallel local checks run side by side (NEXT_DIST_DIR=.next-a).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  trailingSlash: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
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
        ],
      },
    ];
  },
};

export default nextConfig;
