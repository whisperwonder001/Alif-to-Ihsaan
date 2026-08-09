import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export interface LogoProps {
  className?: string;
  markSize?: number;
}

/**
 * Logo
 * ---------------------------------------------------------------
 * Real brand mark (from the provided Brand Style Guide) + text
 * wordmark in our own type, rather than an image containing the
 * wordmark — this keeps the site name selectable text, scales
 * crisply at any size, and doesn't depend on a separate horizontal
 * lockup file existing for every context.
 */
function Logo({ className, markSize = 36 }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center gap-2.5", className)}>
      <Image
        src="/logo-mark.png"
        alt=""
        width={markSize}
        height={markSize}
        priority
        className="shrink-0"
      />
      <span className="text-h4 font-semibold text-heading">
        {siteConfig.shortName}
      </span>
    </Link>
  );
}

export { Logo };
