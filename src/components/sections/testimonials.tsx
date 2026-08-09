import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface TestimonialsProps {
  eyebrow?: string;
  title: string;
  testimonials: Testimonial[];
}

/**
 * Testimonials
 * ---------------------------------------------------------------
 * Static grid rather than a carousel — simpler to build, fully
 * accessible by default (no slide/swipe interaction to manage), and
 * fits the MBS "avoid unnecessary animation" principle. Revisit as
 * a carousel only if the volume of testimonials outgrows a 3-up
 * grid.
 */
function Testimonials({ eyebrow, title, testimonials }: TestimonialsProps) {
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
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="shadow-none">
              <CardContent className="pt-6">
                <p className="text-paragraph text-body">&ldquo;{testimonial.quote}&rdquo;</p>
                <p className="mt-4 text-small font-semibold text-heading">
                  {testimonial.name}
                </p>
                <p className="text-small text-body">{testimonial.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export { Testimonials };
