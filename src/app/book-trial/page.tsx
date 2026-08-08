import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/page-header";
import { TrialBookingForm } from "@/components/sections/trial-booking-form";
import { Alert } from "@/components/ui/alert";

export const metadata: Metadata = {
  title: "Book a Free Trial",
  description:
    "Book a free trial lesson with Alif to Ihsaan — a full lesson, not a sales call.",
};

export default function BookTrialPage() {
  return (
    <>
      <PageHeader
        label="Book a Trial"
        title="Book your free trial lesson"
        description="A full, real lesson with a certified teacher — not a sales call. See our teaching approach for yourself, no commitment required."
      />

      <section className="section-spacing">
        <div className="mx-auto max-w-xl px-6">
          <Alert variant="info" title="Trial slots fill quickly" className="mb-8">
            Submit your request at least three days in advance to secure your
            preferred time.
          </Alert>
          <TrialBookingForm />
        </div>
      </section>
    </>
  );
}
