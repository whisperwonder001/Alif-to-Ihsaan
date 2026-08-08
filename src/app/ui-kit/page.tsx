import { Bell, BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Alert } from "@/components/ui/alert";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

/**
 * INTERNAL ONLY — not part of the real site, not linked from
 * anywhere public. Exists purely so components can be reviewed
 * visually as they're built. Safe to delete once the real pages
 * are assembled.
 */
export default function UiKitPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-16 px-6 py-16">
      <header>
        <p className="text-small tracking-[0.2em] text-accent uppercase">
          Internal
        </p>
        <h1 className="text-h3">UI Kit — Component Review</h1>
      </header>

      <section className="space-y-4">
        <h2 className="text-h4">Buttons</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Book a Trial</Button>
          <Button variant="accent">Explore Courses</Button>
          <Button variant="outline">Learn More</Button>
          <Button variant="ghost">Cancel</Button>
          <Button variant="link">View details</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-h4">Badges</h2>
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="accent">Accent</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="muted">Muted</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="error">Error</Badge>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-h4">Form fields</h2>
        <div className="max-w-sm space-y-2">
          <Label htmlFor="demo-email">Email address</Label>
          <Input id="demo-email" type="email" placeholder="you@example.com" />
        </div>
        <div className="max-w-sm space-y-2">
          <Label htmlFor="demo-error">With error state</Label>
          <Input id="demo-error" aria-invalid defaultValue="not-an-email" />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-h4">Cards</h2>
        <Card className="max-w-sm">
          <CardHeader>
            <BookOpen className="size-6 text-primary" strokeWidth={2} />
            <CardTitle>Qur&apos;an Reading Foundations</CardTitle>
            <CardDescription>
              Master the Arabic alphabet and reading fluency with structured,
              one-to-one guidance.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Badge variant="muted">Beginner</Badge>
          </CardContent>
          <CardFooter>
            <Button size="sm">View course</Button>
          </CardFooter>
        </Card>
      </section>

      <section className="space-y-4">
        <h2 className="text-h4">Alerts</h2>
        <div className="space-y-3">
          <Alert variant="info" title="Trial classes fill quickly">
            Book at least three days in advance to secure your preferred time.
          </Alert>
          <Alert variant="success" title="Trial booked">
            You&apos;ll receive a confirmation email shortly.
          </Alert>
          <Alert variant="warning" title="Session starting soon">
            Your class begins in 15 minutes.
          </Alert>
          <Alert variant="error" title="Payment failed">
            Please check your card details and try again.
          </Alert>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-h4">Accordion</h2>
        <Accordion type="single" collapsible className="max-w-lg">
          <AccordionItem value="item-1">
            <AccordionTrigger>What age can my child start?</AccordionTrigger>
            <AccordionContent>
              We welcome students from age five, with lessons paced to suit
              each learner.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Do you teach adults too?</AccordionTrigger>
            <AccordionContent>
              Yes — many of our students are adults learning to read Qur&apos;an
              for the first time.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <section className="space-y-4">
        <h2 className="text-h4">Tabs</h2>
        <Tabs defaultValue="overview" className="max-w-lg">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
            <TabsTrigger value="teacher">Teacher</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            A structured path from alphabet recognition to confident, fluent
            Qur&apos;an reading.
          </TabsContent>
          <TabsContent value="curriculum">
            Twelve modules covering Tajweed rules, Makharij, and guided
            recitation practice.
          </TabsContent>
          <TabsContent value="teacher">
            Taught by certified Tajweed instructors with ijazah in Qur&apos;anic
            recitation.
          </TabsContent>
        </Tabs>
      </section>

      <section className="space-y-4">
        <h2 className="text-h4">Icon usage (Lucide, 2px stroke)</h2>
        <div className="flex gap-4 text-primary">
          <Bell strokeWidth={2} />
          <BookOpen strokeWidth={2} />
        </div>
      </section>
    </main>
  );
}
