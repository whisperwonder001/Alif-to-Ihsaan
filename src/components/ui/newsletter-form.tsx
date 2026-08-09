"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const newsletterSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

export interface NewsletterFormProps
  extends Omit<React.ComponentPropsWithoutRef<"form">, "onSubmit"> {
  /** Called with the validated email. Wire this up to your ESP/API later. */
  onSubscribe?: (email: string) => Promise<void> | void;
}

/**
 * NewsletterForm
 * ---------------------------------------------------------------
 * Validated with Zod via React Hook Form, per the MBS tech stack.
 * `onSubscribe` is left as a callback rather than hardcoding an API
 * call — wire it to whatever email service is chosen later.
 */
function NewsletterForm({ className, onSubscribe, ...props }: NewsletterFormProps) {
  const [submitted, setSubmitted] = React.useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
  });

  async function onSubmit(values: NewsletterValues) {
    await onSubscribe?.(values.email);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className={cn("flex items-center gap-2 text-body text-success-strong", className)}>
        <CheckCircle2 className="size-5" strokeWidth={2} aria-hidden="true" />
        <p className="text-small font-medium">You&apos;re subscribed — jazakallahu khairan.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn("flex flex-col gap-2 sm:flex-row sm:items-start", className)}
      {...props}
    >
      <div className="flex-1">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <Input
          id="newsletter-email"
          type="email"
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "newsletter-email-error" : undefined}
          {...register("email")}
        />
        {errors.email ? (
          <p id="newsletter-email-error" className="mt-1 text-small text-error">
            {errors.email.message}
          </p>
        ) : null}
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Subscribing…" : "Subscribe"}
      </Button>
    </form>
  );
}

export { NewsletterForm };
