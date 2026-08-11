import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/page-header";
import { ResourceCard } from "@/components/sections/resource-card";
import {
  Pagination,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
} from "@/components/ui/pagination";
import { resources } from "@/data/resources";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Guides and articles on Tajweed, Qur'an learning, and building a consistent home routine.",
};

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
              <ResourceCard
                key={resource.slug}
                category={resource.category}
                title={resource.title}
                description={resource.description}
                href={`/resources/${resource.slug}`}
                imageAlt={resource.imageAlt}
              />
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
