import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/page-header";
import { Testimonials } from "@/components/sections/testimonials";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What students and parents say about learning with Alif to Ihsaan.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader
        label="Testimonials"
        title="Stories from our students and families"
      />

      <Testimonials
        title="What our students say"
        testimonials={[
          {
            quote:
              "My son went from not knowing the alphabet to reading full pages in six months.",
            name: "Amina R.",
            role: "Parent of a student",
          },
          {
            quote:
              "The Tajweed course finally made the rules click for me as an adult learner.",
            name: "Yusuf K.",
            role: "Adult student",
          },
          {
            quote: "Patient, structured, and genuinely caring teachers.",
            name: "Fatima S.",
            role: "Parent of a student",
          },
          {
            quote:
              "I tried three other platforms before this one — the structure here is what made the difference.",
            name: "Omar T.",
            role: "Adult student",
          },
          {
            quote:
              "My daughters look forward to their lessons every week, which says everything.",
            name: "Layla H.",
            role: "Parent of two students",
          },
          {
            quote: "Clear progress I could actually see, week over week.",
            name: "Bilal M.",
            role: "Adult student",
          },
        ]}
      />

      <CTA
        title="Ready to start your own story?"
        description="Book a free trial lesson and see what a structured approach can do."
        primaryCta={{ label: "Book a Free Trial", href: "/book-trial" }}
        secondaryCta={{ label: "View Courses", href: "/courses" }}
      />
    </>
  );
}
