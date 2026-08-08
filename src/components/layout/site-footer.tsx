import Link from "next/link";

import { siteConfig } from "@/config/site";
import type { NavItem } from "@/types";
import { NewsletterForm } from "@/components/ui/newsletter-form";

const explore: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Learning Method", href: "/learning-method" },
  { label: "Testimonials", href: "/testimonials" },
];

const support: NavItem[] = [
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Free Resources", href: "/free-resources" },
  { label: "Blog", href: "/blog" },
];

/**
 * SiteFooter
 * ---------------------------------------------------------------
 * Sitemap + newsletter signup + brand line. Link groups are plain
 * arrays here (small, static) — if these grow or need editing
 * outside code, move them to `src/data`.
 */
function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-[1280px] px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="text-h4 font-semibold text-heading">{siteConfig.shortName}</p>
            <p className="mt-3 max-w-sm text-small text-body">{siteConfig.tagline}</p>
            <div className="mt-6 max-w-sm">
              <p className="mb-2 text-small font-medium text-heading">
                Get learning tips &amp; updates
              </p>
              <NewsletterForm />
            </div>
          </div>

          <nav aria-label="Explore">
            <p className="mb-3 text-small font-semibold text-heading">Explore</p>
            <ul className="flex flex-col gap-2">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-small text-body transition-colors duration-fast ease-standard hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Support">
            <p className="mb-3 text-small font-semibold text-heading">Support</p>
            <ul className="flex flex-col gap-2">
              {support.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-small text-body transition-colors duration-fast ease-standard hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 text-small text-body sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.links.email}</p>
        </div>
      </div>
    </footer>
  );
}

export { SiteFooter };
