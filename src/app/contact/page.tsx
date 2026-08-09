import type { Metadata } from "next";
import { Mail } from "lucide-react";

import { PageHeader } from "@/components/sections/page-header";
import { ContactForm } from "@/components/sections/contact-form";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Alif to Ihsaan.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        title="Get in touch"
        description="Questions about courses, scheduling, or pricing? Send us a message."
      />

      <section className="section-spacing">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-6 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="mb-2 text-small font-semibold tracking-[0.15em] text-primary uppercase">
              Reach us directly
            </p>
            <div className="flex items-center gap-3 text-body">
              <Mail className="size-5 text-primary" strokeWidth={2} />
              <span>{siteConfig.links.email}</span>
            </div>
            <p className="mt-6 text-small text-body">
              We typically respond within one business day.
            </p>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
