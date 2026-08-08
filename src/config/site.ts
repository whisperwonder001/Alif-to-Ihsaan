/**
 * Central site configuration. Metadata, SEO defaults, and any
 * cross-cutting site identity values are read from here — never
 * duplicated inline in individual pages.
 */
export const siteConfig = {
  name: "Alif to Ihsaan",
  shortName: "Alif to Ihsaan",
  tagline: "Qur'an Reading & Tajweed, Taught with Excellence",
  description:
    "Alif to Ihsaan is a premium Islamic learning platform, beginning with " +
    "structured Qur'an reading and Tajweed instruction and growing into a " +
    "complete curriculum spanning Arabic, Islamic Studies, and Tarbiyah.",
  url: "https://www.aliftoihsaan.com",
  ogImage: "/og-image.png",
  locale: "en",
  keywords: [
    "Quran classes",
    "Tajweed",
    "Islamic education",
    "Arabic learning",
    "online Quran teacher",
  ],
  links: {
    // Populate as real profiles/contacts are confirmed.
    instagram: "",
    facebook: "",
    youtube: "",
    email: "hello@aliftoihsaan.com",
  },
} as const;

export type SiteConfig = typeof siteConfig;
