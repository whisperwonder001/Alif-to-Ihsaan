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

const trialSchema = z.object({
  studentName: z.string().min(1, "Student name is required"),
  studentAge: z.string().min(1, "Age is required"),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  availability: z.string().min(1, "Let us know your general availability"),
  notes: z.string().optional(),
  // Honeypot — see ContactForm for the same pattern explained.
  botField: z.string().optional(),
});

type TrialValues = z.infer<typeof trialSchema>;

/**
 * TrialBookingForm
 * ---------------------------------------------------------------
 * Submits to Netlify Forms — see `submitNetlifyForm`. The <form>'s
 * `name`/`data-netlify`/hidden `form-name` must stay in sync with
 * the `formName` passed below.
 */
function TrialBookingForm() {
  const [status, setStatus] = React.useState<"idle" | "submitted" | "error">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TrialValues>({ resolver: zodResolver(trialSchema) });

  async function onSubmit(values: TrialValues) {
    if (values.botField) {
      setStatus("submitted");
      return;
    }
    try {
      await submitNetlifyForm("book-trial", {
        studentName: values.studentName,
        studentAge: values.studentAge,
        email: values.email,
        availability: values.availability,
        notes: values.notes ?? "",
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
          <p className="font-semibold text-heading">Trial request received</p>
          <p className="text-small text-body">
            We&apos;ll email you within 24 hours to confirm a time.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      name="book-trial"
      data-netlify="true"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5"
    >
      <input type="hidden" name="form-name" value="book-trial" />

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
              Your request wasn&apos;t sent. Please try again, or email us directly.
            </p>
          </div>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="trial-name">Student&apos;s name</Label>
          <Input
            id="trial-name"
            aria-invalid={!!errors.studentName}
            aria-describedby={errors.studentName ? "trial-name-error" : undefined}
            {...register("studentName")}
          />
          {errors.studentName ? (
            <p id="trial-name-error" className="text-small text-error">
              {errors.studentName.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="trial-age">Student&apos;s age</Label>
          <Input
            id="trial-age"
            aria-invalid={!!errors.studentAge}
            aria-describedby={errors.studentAge ? "trial-age-error" : undefined}
            {...register("studentAge")}
          />
          {errors.studentAge ? (
            <p id="trial-age-error" className="text-small text-error">
              {errors.studentAge.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="trial-email">Email address</Label>
        <Input
          id="trial-email"
          type="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "trial-email-error" : undefined}
          {...register("email")}
        />
        {errors.email ? (
          <p id="trial-email-error" className="text-small text-error">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="trial-availability">General availability</Label>
        <Input
          id="trial-availability"
          placeholder="e.g. Weekday evenings, UK time"
          aria-invalid={!!errors.availability}
          aria-describedby={errors.availability ? "trial-availability-error" : undefined}
          {...register("availability")}
        />
        {errors.availability ? (
          <p id="trial-availability-error" className="text-small text-error">
            {errors.availability.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="trial-notes">Anything else we should know? (optional)</Label>
        <Textarea id="trial-notes" {...register("notes")} />
      </div>

      <Button type="submit" disabled={isSubmitting} className="self-start">
        {isSubmitting ? "Submitting…" : "Request Free Trial"}
      </Button>
    </form>
  );
}

export { TrialBookingForm };
