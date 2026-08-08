import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Input
 * ---------------------------------------------------------------
 * Base text field. Pair with `Label` for accessible forms, and with
 * React Hook Form + Zod for validation (see `lib/utils.ts` for the
 * shared `cn` helper used throughout). `aria-invalid` styling is
 * built in — pass it from your form state rather than styling error
 * borders ad hoc.
 */
export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "flex h-11 w-full min-w-0 rounded-sm border border-border bg-surface px-4 text-paragraph text-heading placeholder:text-body/60 transition-colors duration-fast ease-standard outline-none",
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
Input.displayName = "Input";

export { Input };
