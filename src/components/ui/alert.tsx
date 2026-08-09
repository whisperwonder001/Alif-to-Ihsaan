import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { AlertCircle, CheckCircle2, Info, TriangleAlert } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Alert
 * ---------------------------------------------------------------
 * Inline status message (form errors, confirmations, notices).
 * Not for transient/dismissible popups — see the Toast pattern
 * (added when a use case needs it) for those.
 */
const alertVariants = cva(
  "flex items-start gap-3 rounded-sm border p-4 text-small",
  {
    variants: {
      variant: {
        info: "border-border bg-muted text-body [&_svg]:text-primary",
        success: "border-success/30 bg-success/5 text-heading [&_svg]:text-success-strong",
        warning: "border-warning/30 bg-warning/5 text-heading [&_svg]:text-warning-strong",
        error: "border-error/30 bg-error/5 text-heading [&_svg]:text-error",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  },
);

const icons = {
  info: Info,
  success: CheckCircle2,
  warning: TriangleAlert,
  error: AlertCircle,
} as const;

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  title?: string;
}

function Alert({ className, variant = "info", title, children, ...props }: AlertProps) {
  const Icon = icons[variant ?? "info"];
  return (
    <div role="alert" className={cn(alertVariants({ variant }), className)} {...props}>
      <Icon className="mt-0.5 size-5 shrink-0" strokeWidth={2} aria-hidden="true" />
      <div className="flex flex-col gap-1">
        {title ? <p className="font-semibold text-heading">{title}</p> : null}
        {children ? <div className="text-body">{children}</div> : null}
      </div>
    </div>
  );
}

export { Alert, alertVariants };
