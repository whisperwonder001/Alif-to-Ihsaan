"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, TriangleAlert } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { submitNetlifyForm } from "@/lib/netlify-forms";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  message: z.string().min(10, "Message should be at least 10 characters"),
  // Honeypot: real visitors never see or fill this field (hidden via
  // CSS below). If it's filled, the submission is almost certainly a
  // bot — silently drop it instead of sending.
  botField: z.string().optional(),
});

type ContactValues = z.infer<typeof contactSchema>;

/**
 * ContactForm
 * ---------------------------------------------------------------
 * Submits to Netlify Forms (see `submitNetlifyForm`) — no external
 * service or backend needed, since Netlify already hosts this site.
 * The <form>'s `name`, `data-netlify="true"`, and hidden `form-name`
 * field must stay in sync with the `formName` passed to
 * `submitNetlifyForm` below, or Netlify won't recognize submissions.
 */
function ContactForm() {
  const [status, setStatus] = React.useState<"idle" | "submitted" | "error">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(values: ContactValues) {
    if (values.botField) {
      // Likely a bot — pretend success without actually sending.
      setStatus("submitted");
      return;
    }
    try {
      await submitNetlifyForm("contact", {
        name: values.name,
        email: values.email,
        message: values.message,
      });
      setStatus("submitted");
    } catch {
      setStatus("error");
    }
  }

  if (status === "submitted") {
    return (
      <div className="flex items-start gap-3 rounded-sm border border-success/30 bg-success/5 p-4">
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success-strong" strokeWidth={2} />
        <div>
          <p className="font-semibold text-heading">Message sent</p>
          <p className="text-small text-body">
            We&apos;ll get back to you within one business day, in shaa Allah.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      name="contact"
      data-netlify="true"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5"
    >
      {/* Required for Netlify's build-time form detection */}
      <input type="hidden" name="form-name" value="contact" />

      {/* Honeypot field — visually hidden, skipped by screen readers
       * and keyboard tabbing, never filled by a real person. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input tabIndex={-1} autoComplete="off" {...register("botField")} />
        </label>
      </div>

      {status === "error" ? (
        <div className="flex items-start gap-3 rounded-sm border border-error/30 bg-error/5 p-4">
          <TriangleAlert className="mt-0.5 size-5 shrink-0 text-error" strokeWidth={2} />
          <div>
            <p className="font-semibold text-heading">Something went wrong</p>
            <p className="text-small text-body">
              Your message wasn&apos;t sent. Please try again, or email us directly.
            </p>
          </div>
        </div>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="contact-name">Name</Label>
        <Input
          id="contact-name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          {...register("name")}
        />
        {errors.name ? (
          <p id="contact-name-error" className="text-small text-error">
            {errors.name.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-email">Email address</Label>
        <Input
          id="contact-email"
          type="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          {...register("email")}
        />
        {errors.email ? (
          <p id="contact-email-error" className="text-small text-error">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          {...register("message")}
        />
        {errors.message ? (
          <p id="contact-message-error" className="text-small text-error">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <Button type="submit" disabled={isSubmitting} className="self-start">
        {isSubmitting ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}

export { ContactForm };
