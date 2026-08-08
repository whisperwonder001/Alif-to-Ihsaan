import type { Metadata } from "next";
import { BookOpen, Heart, ShieldCheck } from "lucide-react";

import { PageHeader } from "@/components/sections/page-header";
import { WhyUs } from "@/components/sections/why-us";
import { QuoteBanner } from "@/components/sections/quote-banner";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Alif to Ihsaan's mission, teaching philosophy, and commitment to structured, high-quality Qur'an and Tajweed education.",
};

/**
 * About page. Copy is placeholder — written to be realistic in
 * tone/length for layout review, not sourced from real biography or
 * history. Replace before public launch.
 */
export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About"
        title="A calmer, more structured way to learn the Qur'an"
        description="Alif to Ihsaan was founded on a simple belief: that learning to read and recite the Qur'an deserves the same care, structure, and patience as any serious education."
      />

      <section className="section-spacing">
        <div className="mx-auto max-w-3xl space-y-6 px-6 text-paragraph text-body">
          <p>
            Too many students are handed a mushaf and told to sound things out,
            with little structure and even less feedback. We built Alif to
            Ihsaan to change that — starting with Qur&apos;an reading and
            Tajweed, and growing into a complete Islamic learning platform
            covering Arabic, Islamic Studies, and Tarbiyah.
          </p>
          <p>
            Every lesson is one-to-one, live, and guided by a certified
            teacher who corrects pronunciation in real time — not a
            pre-recorded video, and not a crowded classroom where quieter
            students fall behind.
          </p>
        </div>
      </section>

      <WhyUs
        eyebrow="Our Values"
        title="What guides how we teach"
        features={[
          {
            icon: <ShieldCheck strokeWidth={2} />,
            title: "Correctness first",
            description:
              "Tajweed isn't an add-on — it's built into every lesson from the very first letter.",
          },
          {
            icon: <Heart strokeWidth={2} />,
            title: "Tarbiyah alongside recitation",
            description:
              "Character and adab are taught intentionally, not left to chance.",
          },
          {
            icon: <BookOpen strokeWidth={2} />,
            title: "Structure over guesswork",
            description:
              "A clear, staged curriculum means every student knows what's next.",
          },
        ]}
      />

      <QuoteBanner
        arabic="خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ"
        translation="The best among you are those who learn the Qur'an and teach it."
        source="Sahih al-Bukhari"
      />

      <CTA
        title="Meet your teacher"
        description="Book a free trial lesson and experience our teaching approach firsthand."
        primaryCta={{ label: "Book a Free Trial", href: "/book-trial" }}
        secondaryCta={{ label: "View Courses", href: "/courses" }}
      />
    </>
  );
}
