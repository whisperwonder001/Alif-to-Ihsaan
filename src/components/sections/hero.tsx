import * as React from "react";
import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export interface HeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

/**
 * Hero
 * ---------------------------------------------------------------
 * Homepage opening section. Server component — the entrance motion
 * (fade + slide-up, per MBS: 200–350ms, no bounce) is done with a
 * pure CSS animation (`animate-fade-up`, see globals.css) rather
 * than Framer Motion, so this above-the-fold content ships zero
 * extra client JS and renders immediately. Framer Motion is still
 * used elsewhere for scroll-triggered reveals, which genuinely need
 * JS (see `Statistics`).
 */
function Hero({ eyebrow, title, description, primaryCta, secondaryCta }: HeroProps) {
  return (
    <section className="section-spacing">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-6 px-6 text-center">
        <Image
          src="/hero-motif.svg"
          alt=""
          width={72}
          height={72}
          className="animate-fade-up"
          priority
        />

        {eyebrow ? (
          <div className="animate-fade-up">
            <Badge variant="outline">{eyebrow}</Badge>
          </div>
        ) : null}

        <h1 className="max-w-3xl animate-fade-up-delay-1">{title}</h1>

        <p className="max-w-xl animate-fade-up-delay-2 text-paragraph text-body">
          {description}
        </p>

        <div className="flex animate-fade-up-delay-3 flex-col gap-3 sm:flex-row">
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

export { Hero };
