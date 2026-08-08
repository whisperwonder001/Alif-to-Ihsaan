import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface ResourceCardProps {
  category: string;
  title: string;
  description: string;
  href: string;
  imageAlt: string;
}

/**
 * ResourceCard
 * ---------------------------------------------------------------
 * For the Resources / Blog / Free Resources listings. `imageAlt`
 * is required (not optional) to keep the eventual thumbnail image
 * accessible per MBS accessibility rules, even though this scaffold
 * doesn't render an image yet — no assets have been provided, so
 * a placeholder block stands in until real imagery exists.
 */
function ResourceCard({ category, title, description, href, imageAlt }: ResourceCardProps) {
  return (
    <Card className="overflow-hidden transition-shadow duration-base ease-standard hover:shadow-md">
      <div
        role="img"
        aria-label={imageAlt}
        className="aspect-[16/10] w-full rounded-t-card bg-muted"
      />
      <CardHeader>
        <Badge variant="outline" className="w-fit">
          {category}
        </Badge>
        <CardTitle className="text-h4">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        <Link
          href={href}
          className="mt-2 inline-flex w-fit items-center gap-1 text-small font-medium text-primary transition-colors duration-fast ease-standard hover:text-primary/80"
        >
          Read more
          <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
        </Link>
      </CardHeader>
    </Card>
  );
}

export { ResourceCard };
