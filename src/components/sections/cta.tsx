import Link from "next/link";

import { Button } from "@/components/ui/button";

export interface CTAProps {
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

/**
 * CTA
 * ---------------------------------------------------------------
 * Closing call-to-action band, typically the last section before
 * the footer. Kept visually distinct via the ivory `secondary`
 * background rather than a competing colour, per MBS "avoid
 * excessive gradients / flashy trends."
 */
function CTA({ title, description, primaryCta, secondaryCta }: CTAProps) {
  return (
    <section className="section-spacing">
      <div className="mx-auto max-w-3xl rounded-card border border-border bg-secondary px-6 py-16 text-center sm:px-16">
        <h2 className="text-h3">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-paragraph text-body">{description}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href={primaryCta.href}>{primaryCta.label}</Link>
          </Button>
          {secondaryCta ? (
            <Button asChild variant="outline" size="lg">
              <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export { CTA };
