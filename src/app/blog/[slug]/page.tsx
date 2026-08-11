import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/sections/page-header";
import { CTA } from "@/components/sections/cta";
import { Badge } from "@/components/ui/badge";
import { blogPosts, getBlogPostBySlug } from "@/data/blog-posts";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <PageHeader label={post.title} title={post.title} description={post.description} />

      <section className="section-spacing">
        <div className="mx-auto max-w-3xl px-6">
          <Badge variant="outline" className="mb-8">
            {post.category}
          </Badge>

          <div className="flex flex-col gap-5">
            {post.body.map((paragraph, index) => (
              <p key={index} className="text-paragraph text-body">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Ready to begin?"
        description="Book a free trial lesson and see our teaching method for yourself — no commitment required."
        primaryCta={{ label: "Book a Free Trial", href: "/book-trial" }}
        secondaryCta={{ label: "Read More on the Blog", href: "/blog" }}
      />
    </>
  );
}
