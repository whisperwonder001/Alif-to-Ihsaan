import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export interface MethodTab {
  value: string;
  label: string;
  content: string;
}

export interface TeachingMethodProps {
  eyebrow?: string;
  title: string;
  tabs: MethodTab[];
}

/**
 * TeachingMethod
 * ---------------------------------------------------------------
 * The homepage "Teaching Method" section — a thin wrapper around
 * the `Tabs` UI primitive, letting visitors self-select what they
 * want to know (curriculum, teachers, format) without a long
 * scrolling wall of text.
 */
function TeachingMethod({ eyebrow, title, tabs }: TeachingMethodProps) {
  return (
    <section className="section-spacing">
      <div className="mx-auto max-w-[720px] px-6 text-center">
        {eyebrow ? (
          <p className="mb-2 text-small font-semibold tracking-[0.15em] text-primary uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="text-h3">{title}</h2>

        <Tabs defaultValue={tabs[0]?.value} className="mt-10 items-center">
          <TabsList className="mx-auto">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value} className="text-left">
              {tab.content}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

export { TeachingMethod };
