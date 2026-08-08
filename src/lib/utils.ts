import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind class lists safely, resolving conflicting utility
 * classes (e.g. "p-4 p-6" -> "p-6"). Used by every component that
 * accepts a `className` prop, per the MBS component rules.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
