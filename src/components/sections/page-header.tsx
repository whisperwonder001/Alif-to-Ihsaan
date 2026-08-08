import * as React from "react";

import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbCurrent,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export interface PageHeaderProps {
  label: string;
  title: string;
  description?: string;
}

/**
 * PageHeader
 * ---------------------------------------------------------------
 * Shared intro block for every inner page (About, Courses, FAQ,
 * etc.) — breadcrumb + title + optional description. Keeps that
 * pattern consistent without every page re-implementing it.
 */
function PageHeader({ label, title, description }: PageHeaderProps) {
  return (
    <section className="border-b border-border bg-secondary">
      <div className="mx-auto max-w-[1280px] px-6 py-16">
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbCurrent>{label}</BreadcrumbCurrent>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="max-w-2xl text-h2">{title}</h1>
        {description ? (
          <p className="mt-4 max-w-xl text-paragraph text-body">{description}</p>
        ) : null}
      </div>
    </section>
  );
}

export { PageHeader };
