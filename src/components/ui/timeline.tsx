import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Timeline
 * ---------------------------------------------------------------
 * Vertical sequence of steps/milestones (e.g. "Learning Journey" on
 * the homepage, or a course curriculum outline). Composed as
 * `Timeline > TimelineItem > (TimelineIndicator, TimelineContent)`
 * so each step can hold arbitrary content.
 */
const Timeline = React.forwardRef<HTMLOListElement, React.ComponentPropsWithoutRef<"ol">>(
  ({ className, ...props }, ref) => (
    <ol ref={ref} className={cn("flex flex-col", className)} {...props} />
  ),
);
Timeline.displayName = "Timeline";

interface TimelineItemProps extends React.ComponentPropsWithoutRef<"li"> {
  /** Hides the connecting line below the indicator — set on the last item. */
  isLast?: boolean;
}

const TimelineItem = React.forwardRef<HTMLLIElement, TimelineItemProps>(
  ({ className, isLast, children, ...props }, ref) => (
    <li ref={ref} className={cn("relative flex gap-6 pb-12 last:pb-0", className)} {...props}>
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute top-11 left-[19px] h-[calc(100%-2.75rem)] w-px bg-border"
        />
      )}
      {children}
    </li>
  ),
);
TimelineItem.displayName = "TimelineItem";

const TimelineIndicator = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<"div">
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-surface text-small font-semibold text-primary",
      className,
    )}
    {...props}
  >
    {children}
  </div>
));
TimelineIndicator.displayName = "TimelineIndicator";

const TimelineContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<"div">
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-1 flex-col gap-1 pt-1.5", className)} {...props} />
));
TimelineContent.displayName = "TimelineContent";

export { Timeline, TimelineItem, TimelineIndicator, TimelineContent };
