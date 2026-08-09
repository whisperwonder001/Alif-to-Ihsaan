import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

const routes = [
  "",
  "/about",
  "/courses",
  "/learning-method",
  "/resources",
  "/testimonials",
  "/faq",
  "/contact",
  "/book-trial",
  "/blog",
  "/free-resources",
];

/**
 * Generates sitemap.xml at build time. Route list is inlined here
 * since it's small and static — if course/blog detail pages are
 * added later with dynamic slugs, extend this to map over that
 * data source instead of hardcoding.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
