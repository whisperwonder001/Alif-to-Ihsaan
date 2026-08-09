import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";

import { PageHeader } from "@/components/sections/page-header";
import { CTA } from "@/components/sections/cta";
import { Badge } from "@/components/ui/badge";
import { courses, getCourseBySlug } from "@/data/courses";
import { courseIcons } from "@/lib/course-icons";

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Required for static export: tells Next which slugs to
 * pre-render at build time, since there's no server available at
 * request time to resolve dynamic params.
 */
export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return {};
  return {
    title: course.title,
    description: course.description,
  };
}

export default async function CourseDetailPage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  const Icon = courseIcons[course.icon];

  return (
    <>
      <PageHeader label={course.title} title={course.title} description={course.description} />

      <section className="section-spacing">
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex size-14 items-center justify-center rounded-sm bg-primary/10 text-primary">
              <Icon className="size-7" strokeWidth={2} />
            </div>
            <Badge variant="muted">{course.level}</Badge>
          </div>

          <p className="text-paragraph text-body">{course.longDescription}</p>

          <h2 className="mt-10 text-h4">What you&apos;ll walk away with</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {course.outcomes.map((outcome) => (
              <li key={outcome} className="flex items-start gap-3">
                <Check
                  className="mt-0.5 size-5 shrink-0 text-primary"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span className="text-paragraph text-body">{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA
        title={`Ready to start ${course.title}?`}
        description="Book a free trial lesson and we'll confirm this is the right fit before you commit to anything."
        primaryCta={{ label: "Book a Free Trial", href: "/book-trial" }}
        secondaryCta={{ label: "View All Courses", href: "/courses" }}
      />
    </>
  );
}
