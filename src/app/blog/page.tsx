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
  title: "Blog",
  description: "News, reflections, and updates from Alif to Ihsaan.",
};

const posts = [
  {
    category: "News",
    title: "Welcome to Alif to Ihsaan",
    description: "Why we started this platform, and what's coming next.",
    href: "/blog/welcome",
    imageAlt: "Illustration representing a welcome banner",
  },
  {
    category: "Reflection",
    title: "Why Tajweed Matters Beyond Pronunciation",
    description: "How correct recitation connects to deeper reflection on meaning.",
    href: "/blog/why-tajweed-matters",
    imageAlt: "Illustration representing reflection during recitation",
  },
  {
    category: "Update",
    title: "New Advanced Recitation Track Now Open",
    description: "Details on our new advanced recitation track for confident readers.",
    href: "/blog/advanced-track-launch",
    imageAlt: "Illustration representing an advanced course launch",
  },
];

export default function BlogPage() {
  return (
    <>
      <PageHeader label="Blog" title="News and reflections" />

      <section className="section-spacing">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <ResourceCard key={post.href} {...post} />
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
