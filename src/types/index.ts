import type { ReactNode } from "react";

/**
 * Shared cross-cutting types. Feature-specific types (e.g. a future
 * `Course` or `Lesson` shape) should live in `src/types/<feature>.ts`
 * rather than growing this file indefinitely.
 */

export interface BaseComponentProps {
  className?: string;
  children?: ReactNode;
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
}
