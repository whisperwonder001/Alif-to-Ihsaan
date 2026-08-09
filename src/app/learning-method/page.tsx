import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/page-header";
import { LearningJourney } from "@/components/sections/learning-journey";
import { TeachingMethod } from "@/components/sections/teaching-method";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Learning Method",
  description:
    "How Alif to Ihsaan structures lessons — from format and curriculum to teacher qualifications.",
};

export default function LearningMethodPage() {
  return (
    <>
      <PageHeader
        label="Learning Method"
        title="A clear, staged path to fluent recitation"
        description="No guesswork — every student follows the same proven structure, paced to their own progress."
      />

      <LearningJourney
        eyebrow="The Journey"
        title="From your first letter to fluent recitation"
        steps={[
          {
            title: "Alphabet & Sounds",
            description: "Recognise and pronounce every Arabic letter correctly.",
          },
          {
            title: "Connected Reading",
            description: "Blend letters into words with correct Tajweed rules.",
          },
          {
            title: "Guided Recitation",
            description: "Read full passages with a teacher correcting in real time.",
          },
          {
            title: "Fluent Recitation",
            description: "Recite full passages with confidence and correct rhythm.",
          },
        ]}
      />

      <TeachingMethod
        eyebrow="How It Works"
        title="What a typical week looks like"
        tabs={[
          {
            value: "format",
            label: "Format",
            content:
              "Weekly 1:1 live video lessons, 30–45 minutes, with practice tasks between sessions and direct feedback from your teacher.",
          },
          {
            value: "curriculum",
            label: "Curriculum",
            content:
              "A staged programme covering alphabet, connected reading, Tajweed rules, and guided recitation — each stage builds on the last.",
          },
          {
            value: "teachers",
            label: "Teachers",
            content:
              "All teachers are carefully vetted and specifically trained in teaching Qur'an reading and Tajweed to beginners of all ages.",
          },
        ]}
      />

      <CTA
        title="See it for yourself"
        description="Book a free trial lesson — no commitment required."
        primaryCta={{ label: "Book a Free Trial", href: "/book-trial" }}
        secondaryCta={{ label: "View Courses", href: "/courses" }}
      />
    </>
  );
}
