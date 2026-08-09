import {
  Timeline,
  TimelineItem,
  TimelineIndicator,
  TimelineContent,
} from "@/components/ui/timeline";

export interface JourneyStep {
  title: string;
  description: string;
}

export interface LearningJourneyProps {
  eyebrow?: string;
  title: string;
  steps: JourneyStep[];
}

/**
 * LearningJourney
 * ---------------------------------------------------------------
 * The homepage "Learning Journey" section — a thin wrapper around
 * the `Timeline` UI primitive with section-level heading and
 * spacing, so the primitive itself stays generic and reusable
 * elsewhere (e.g. a course curriculum outline).
 */
function LearningJourney({ eyebrow, title, steps }: LearningJourneyProps) {
  return (
    <section className="section-spacing bg-secondary">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <div>
            {eyebrow ? (
              <p className="mb-2 text-small font-semibold tracking-[0.15em] text-primary uppercase">
                {eyebrow}
              </p>
            ) : null}
            <h2 className="max-w-sm text-h3">{title}</h2>
          </div>

          <Timeline>
            {steps.map((step, index) => (
              <TimelineItem key={step.title} isLast={index === steps.length - 1}>
                <TimelineIndicator>{index + 1}</TimelineIndicator>
                <TimelineContent>
                  <p className="font-medium text-heading">{step.title}</p>
                  <p className="text-small text-body">{step.description}</p>
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        </div>
      </div>
    </section>
  );
}

export { LearningJourney };
