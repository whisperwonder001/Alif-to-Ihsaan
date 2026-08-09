import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Badge
 * ---------------------------------------------------------------
 * Small inline label for status, category, or metadata (e.g. course
 * level, "New", section eyebrows). Not interactive by default — wrap
 * in a Button or <a> if it needs to be clickable.
 */
const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-small font-medium transition-colors duration-fast ease-standard",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-white",
        accent: "border-transparent bg-accent text-heading",
        outline: "border-border bg-transparent text-heading",
        muted: "border-transparent bg-muted text-body",
        success: "border-transparent bg-success/10 text-success-strong",
        warning: "border-transparent bg-warning/10 text-warning-strong",
        error: "border-transparent bg-error/10 text-error",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
