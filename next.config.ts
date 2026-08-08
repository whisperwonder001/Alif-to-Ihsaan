import type { NextConfig } from "next";

/**
 * Next.js configuration.
 * Kept intentionally minimal at project init — extend as real
 * requirements (image domains, redirects, i18n) are introduced.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: true,
  },
  // TEMPORARY: static export so the early preview can be deployed via
  // manual drag-and-drop. Remove this once the app needs server-only
  // features (API routes, server actions) and deploy via Netlify's
  // Next.js runtime / git integration instead.
  output: "export",
};

export default nextConfig;
