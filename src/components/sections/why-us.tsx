import * as React from "react";

import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export interface WhyFeature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface WhyUsProps {
  eyebrow?: string;
  title: string;
  description?: string;
  features: WhyFeature[];
}

/**
 * WhyUs
 * ---------------------------------------------------------------
 * "Why Alif to Ihsaan" homepage section — a benefits/features grid.
 * Reuses the base Card so it stays visually consistent with course
 * and resource cards elsewhere, but without a footer/CTA slot.
 */
function WhyUs({ eyebrow, title, description, features }: WhyUsProps) {
  return (
    <section className="section-spacing">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="mx-auto mb-12 max-w-xl text-center">
          {eyebrow ? (
            <p className="mb-2 text-small font-semibold tracking-[0.15em] text-primary uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="text-h3">{title}</h2>
          {description ? (
            <p className="mt-4 text-paragraph text-body">{description}</p>
          ) : null}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="shadow-none">
              <CardHeader>
                <div className="flex size-12 items-center justify-center rounded-sm bg-primary/10 text-primary">
                  {feature.icon}
                </div>
                <CardTitle className="text-h4">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export { WhyUs };
