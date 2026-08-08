import * as React from "react";

import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

/**
 * Textarea
 * ---------------------------------------------------------------
 * Multi-line counterpart to `Input`, sharing the same border/focus/
 * error styling so the two never look mismatched in the same form.
 */
const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, rows = 5, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        rows={rows}
        className={cn(
          "flex w-full min-w-0 rounded-sm border border-border bg-surface px-4 py-3 text-paragraph text-heading placeholder:text-body/60 transition-colors duration-fast ease-standard outline-none",
          "focus-visible:border-primary focus-visible:shadow-[0_0_0_3px_rgba(15,92,77,0.15)]",
          "aria-invalid:border-error aria-invalid:focus-visible:shadow-[0_0_0_3px_rgba(220,38,38,0.15)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";

export { Textarea };
