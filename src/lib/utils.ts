import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge only knows Tailwind's default class names out of
 * the box. Our design tokens add custom font-size utilities
 * (text-h1/h2/h3/h4/text-paragraph/text-small) that it doesn't
 * recognize — without this, it falls back to treating them as
 * "unknown text-* value", which it buckets into the same conflict
 * group as *text color* (text-white, text-heading, etc.). That
 * caused a real bug: any component combining a color like
 * `text-white` with a size like `text-paragraph` would silently
 * lose the color, since whichever came later in the string "won"
 * the (incorrectly shared) group. Explicitly registering our scale
 * as its own font-size group fixes this at the source.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        "text-h1",
        "text-h2",
        "text-h3",
        "text-h4",
        "text-paragraph",
        "text-small",
      ],
    },
  },
});

/**
 * Merges Tailwind class lists safely, resolving conflicting utility
 * classes (e.g. "p-4 p-6" -> "p-6"). Used by every component that
 * accepts a `className` prop, per the MBS component rules.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
