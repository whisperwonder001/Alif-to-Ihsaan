import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/sections/page-header";
import { CTA } from "@/components/sections/cta";
import { Badge } from "@/components/ui/badge";
import { resources, getResourceBySlug } from "@/data/resources";

interface ResourcePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return resources.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
  params,
}: ResourcePageProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);
  if (!resource) return {};
  return {
    title: resource.title,
    description: resource.description,
  };
}

export default async function ResourceDetailPage({ params }: ResourcePageProps) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);

  if (!resource) {
    notFound();
  }

  return (
    <>
      <PageHeader
        label={resource.title}
        title={resource.title}
        description={resource.description}
      />

      <section className="section-spacing">
        <div className="mx-auto max-w-3xl px-6">
          <Badge variant="outline" className="mb-8">
            {resource.category}
          </Badge>

          <div className="flex flex-col gap-5">
            {resource.body.map((paragraph, index) => (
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
        secondaryCta={{ label: "More Resources", href: "/resources" }}
      />
    </>
  );
}
