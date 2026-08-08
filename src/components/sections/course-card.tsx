import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface CourseCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  level: string;
  href: string;
}

/**
 * CourseCard
 * ---------------------------------------------------------------
 * Used in the "Featured Courses" homepage section and on the full
 * Courses listing page. Icon is passed in as a node (typically a
 * Lucide icon) rather than a name string, so callers stay in
 * control of stroke width/size per MBS icon rules.
 */
function CourseCard({ icon, title, description, level, href }: CourseCardProps) {
  return (
    <Card className="flex flex-col transition-shadow duration-base ease-standard hover:shadow-md">
      <CardHeader>
        <div className="flex size-12 items-center justify-center rounded-sm bg-primary/10 text-primary">
          {icon}
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardFooter className="mt-auto flex items-center justify-between">
        <Badge variant="muted">{level}</Badge>
        <Link
          href={href}
          className="inline-flex items-center gap-1 text-small font-medium text-primary transition-colors duration-fast ease-standard hover:text-primary/80"
        >
          View course
          <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
        </Link>
      </CardFooter>
    </Card>
  );
}

export { CourseCard };
