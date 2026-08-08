import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/page-header";
import { ResourceCard } from "@/components/sections/resource-card";
import {
  Pagination,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
} from "@/components/ui/pagination";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Guides and articles on Tajweed, Qur'an learning, and building a consistent home routine.",
};

const resources = [
  {
    category: "Tajweed",
    title: "5 Common Makharij Mistakes",
    description: "The pronunciation errors most beginners make — and how to fix them.",
    href: "/resources/makharij-mistakes",
    imageAlt: "Illustration representing Tajweed pronunciation points",
  },
  {
    category: "Parenting",
    title: "Building a Home Qur'an Routine",
    description: "Practical ways to keep daily recitation consistent as a family.",
    href: "/resources/home-routine",
    imageAlt: "Illustration representing a family reading routine",
  },
  {
    category: "Beginners",
    title: "Your First Week Learning Arabic Letters",
    description: "What to expect and how to practice effectively as a total beginner.",
    href: "/resources/first-week",
    imageAlt: "Illustration representing the Arabic alphabet",
  },
  {
    category: "Tajweed",
    title: "Understanding Ghunnah in 5 Minutes",
    description: "A short, practical explanation of nasal sound rules in recitation.",
    href: "/resources/ghunnah",
    imageAlt: "Illustration representing nasalisation in Tajweed",
  },
  {
    category: "Motivation",
    title: "Staying Consistent When Life Gets Busy",
    description: "How to protect a few minutes of daily practice, even on hard weeks.",
    href: "/resources/staying-consistent",
    imageAlt: "Illustration representing a consistent daily routine",
  },
  {
    category: "Adults",
    title: "It's Not Too Late to Start",
    description: "Why learning to read Qur'an as an adult is more common than you think.",
    href: "/resources/not-too-late",
    imageAlt: "Illustration representing an adult learner",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        label="Resources"
        title="Guides to support your learning"
        description="Practical articles on Tajweed, routine-building, and staying consistent."
      />

      <section className="section-spacing">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {resources.map((resource) => (
              <ResourceCard key={resource.href} {...resource} />
            ))}
          </div>

          <div className="mt-12">
            <Pagination>
              <PaginationPrevious disabled />
              <PaginationLink href="#" isActive>
                1
              </PaginationLink>
              <PaginationLink href="#">2</PaginationLink>
              <PaginationNext />
            </Pagination>
          </div>
        </div>
      </section>
    </>
  );
}
