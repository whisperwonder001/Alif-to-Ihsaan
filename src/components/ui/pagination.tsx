import * as React from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/**
 * Pagination
 * ---------------------------------------------------------------
 * For listing pages (blog, resources) once content outgrows a
 * single page. Composed from plain elements + Button so it stays
 * consistent with the rest of the kit rather than introducing a
 * new interaction pattern.
 */
function Pagination({ className, ...props }: React.ComponentPropsWithoutRef<"nav">) {
  return (
    <nav
      aria-label="Pagination"
      className={cn("flex items-center justify-center gap-1", className)}
      {...props}
    />
  );
}

interface PaginationLinkProps extends React.ComponentPropsWithoutRef<"a"> {
  isActive?: boolean;
}

const PaginationLink = React.forwardRef<HTMLAnchorElement, PaginationLinkProps>(
  ({ className, isActive, ...props }, ref) => (
    <a
      ref={ref}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex size-11 items-center justify-center rounded-button text-small font-medium transition-colors duration-fast ease-standard",
        isActive
          ? "bg-primary text-white"
          : "text-heading hover:bg-muted",
        className,
      )}
      {...props}
    />
  ),
);
PaginationLink.displayName = "PaginationLink";

function PaginationPrevious({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof Button>) {
  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label="Go to previous page"
      className={cn("gap-1", className)}
      {...props}
    >
      <ChevronLeft className="size-4" strokeWidth={2} />
      Previous
    </Button>
  );
}

function PaginationNext({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof Button>) {
  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label="Go to next page"
      className={cn("gap-1", className)}
      {...props}
    >
      Next
      <ChevronRight className="size-4" strokeWidth={2} />
    </Button>
  );
}

function PaginationEllipsis({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("flex size-11 items-center justify-center text-body", className)}
    >
      <MoreHorizontal className="size-4" strokeWidth={2} />
    </span>
  );
}

export {
  Pagination,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
};
