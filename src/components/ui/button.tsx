import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Button
 * ---------------------------------------------------------------
 * Primary interactive control. Variants map directly to brand
 * tokens (primary/accent/outline/ghost) — never hardcode a colour
 * here; every value below resolves to a CSS variable from
 * `src/styles/tokens.css`.
 *
 * - `asChild` renders the styling onto a child element (e.g. a
 *   Next.js <Link>) instead of a <button>, via Radix's Slot.
 * - All sizes keep a minimum 44px hit target per MBS accessibility
 *   rules, even where the visual box looks smaller.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-button text-sm font-semibold transition-colors duration-fast ease-standard disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none",
  {
    variants: {
      variant: {
        primary: "bg-primary text-white hover:bg-primary/90",
        accent: "bg-accent text-heading hover:bg-accent/90",
        outline:
          "border border-border bg-transparent text-heading hover:bg-muted",
        ghost: "bg-transparent text-heading hover:bg-muted",
        link: "bg-transparent text-primary underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        sm: "h-11 px-4 text-small",
        md: "h-11 px-6",
        lg: "h-[3.25rem] px-8 text-paragraph",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
