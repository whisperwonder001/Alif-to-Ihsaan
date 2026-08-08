import type { Metadata } from "next";
import { BookOpen, Sparkles, Users, GraduationCap } from "lucide-react";

import { PageHeader } from "@/components/sections/page-header";
import { CourseCard } from "@/components/sections/course-card";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Explore Alif to Ihsaan's Qur'an reading and Tajweed courses, from complete beginners to advanced recitation.",
};

const courses = [
  {
    icon: <BookOpen strokeWidth={2} />,
    title: "Qur'an Reading Foundations",
    description:
      "Master the Arabic alphabet and reading fluency with structured, one-to-one guidance.",
    level: "Beginner",
    href: "/courses/foundations",
  },
  {
    icon: <Sparkles strokeWidth={2} />,
    title: "Tajweed Mastery",
    description:
      "Learn the rules of correct pronunciation and beautify your recitation.",
    level: "Intermediate",
    href: "/courses/tajweed",
  },
  {
    icon: <Users strokeWidth={2} />,
    title: "Family Qur'an Circle",
    description:
      "A shared learning track designed for parents and children to progress together.",
    level: "All levels",
    href: "/courses/family",
  },
  {
    icon: <GraduationCap strokeWidth={2} />,
    title: "Advanced Recitation & Ijazah Path",
    description:
      "For confident readers ready to refine their recitation toward an ijazah.",
    level: "Advanced",
    href: "/courses/advanced",
  },
];

/**
 * Courses listing page. Course data is inlined here for now — move
 * to `src/data/courses.ts` once real course content exists, so this
 * page just maps over it.
 */
export default function CoursesPage() {
  return (
    <>
      <PageHeader
        label="Courses"
        title="Find the right course for where you are"
        description="Every course is one-to-one and paced to the student — start wherever fits, whether that's the alphabet or advanced Tajweed."
      />

      <section className="section-spacing">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {courses.map((course) => (
              <CourseCard key={course.href} {...course} />
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Not sure which course fits?"
        description="Book a free trial lesson and we'll recommend the right starting point for you."
        primaryCta={{ label: "Book a Free Trial", href: "/book-trial" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
