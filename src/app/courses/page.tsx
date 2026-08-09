import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/page-header";
import { CourseCard } from "@/components/sections/course-card";
import { CTA } from "@/components/sections/cta";
import { courses } from "@/data/courses";
import { courseIcons } from "@/lib/course-icons";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Explore Alif to Ihsaan's Qur'an reading and Tajweed courses, from complete beginners to advanced recitation.",
};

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
            {courses.map((course) => {
              const Icon = courseIcons[course.icon];
              return (
                <CourseCard
                  key={course.slug}
                  icon={<Icon strokeWidth={2} />}
                  title={course.title}
                  description={course.description}
                  level={course.level}
                  href={`/courses/${course.slug}`}
                />
              );
            })}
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
