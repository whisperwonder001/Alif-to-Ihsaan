import * as React from "react";
import { Search as SearchIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * SearchInput
 * ---------------------------------------------------------------
 * Icon-adorned text input for site/resource search. Renders as a
 * native `type="search"` input (gives mobile keyboards a "search"
 * action key and a native clear button in most browsers).
 */
export type SearchInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type"
>;

const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, placeholder = "Search…", ...props }, ref) => (
    <div className="relative w-full">
      <SearchIcon
        className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-body"
        strokeWidth={2}
        aria-hidden="true"
      />
      <input
        ref={ref}
        type="search"
        placeholder={placeholder}
        className={cn(
          "flex h-11 w-full min-w-0 rounded-sm border border-border bg-surface py-2 pr-4 pl-11 text-paragraph text-heading placeholder:text-body/60 transition-colors duration-fast ease-standard outline-none",
          "focus-visible:border-primary focus-visible:shadow-[0_0_0_3px_rgba(15,92,77,0.15)]",
          className,
        )}
        {...props}
      />
    </div>
  ),
);
SearchInput.displayName = "SearchInput";

export { SearchInput };
