import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/page-header";
import { ResourceCard } from "@/components/sections/resource-card";
import {
  Pagination,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
} from "@/components/ui/pagination";
import { blogPosts } from "@/data/blog-posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "News, reflections, and updates from Alif to Ihsaan.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader label="Blog" title="News and reflections" />

      <section className="section-spacing">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {blogPosts.map((post) => (
              <ResourceCard
                key={post.slug}
                category={post.category}
                title={post.title}
                description={post.description}
                href={`/blog/${post.slug}`}
                imageAlt={post.imageAlt}
              />
            ))}
          </div>

          <div className="mt-12">
            <Pagination>
              <PaginationPrevious disabled />
              <PaginationLink href="#" isActive>
                1
              </PaginationLink>
              <PaginationNext />
            </Pagination>
          </div>
        </div>
      </section>
    </>
  );
}
