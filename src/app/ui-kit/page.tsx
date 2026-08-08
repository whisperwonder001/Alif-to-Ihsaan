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
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerTitle,
} from "@/components/ui/drawer";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbCurrent,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Pagination,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
} from "@/components/ui/pagination";
import { Progress } from "@/components/ui/progress";
import { SearchInput } from "@/components/ui/search-input";
import { NewsletterForm } from "@/components/ui/newsletter-form";
import {
  Timeline,
  TimelineItem,
  TimelineIndicator,
  TimelineContent,
} from "@/components/ui/timeline";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

/**
 * INTERNAL ONLY — not part of the real site, not linked from
 * anywhere public. Exists purely so components can be reviewed
 * visually as they're built. Safe to delete once the real pages
 * are assembled.
 */
export default function UiKitPage() {
  return (
    <>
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

      <section className="space-y-4">
        <h2 className="text-h4">Modal (Dialog)</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Book a Trial</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Book your free trial</DialogTitle>
              <DialogDescription>
                Choose a time that works for you and we&apos;ll confirm within 24
                hours.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-2">
              <Label htmlFor="trial-email">Email address</Label>
              <Input id="trial-email" type="email" placeholder="you@example.com" />
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">Cancel</Button>
              </DialogClose>
              <Button>Confirm</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>

      <section className="space-y-4">
        <h2 className="text-h4">Drawer</h2>
        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline">Open filters</Button>
          </DrawerTrigger>
          <DrawerContent side="right">
            <DrawerTitle>Filter courses</DrawerTitle>
            <p className="text-paragraph text-body">
              Drawer content goes here — filters, mobile nav, etc.
            </p>
          </DrawerContent>
        </Drawer>
      </section>

      <section className="space-y-4">
        <h2 className="text-h4">Breadcrumb</h2>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/courses">Courses</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbCurrent>Tajweed Foundations</BreadcrumbCurrent>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </section>

      <section className="space-y-4">
        <h2 className="text-h4">Pagination</h2>
        <Pagination>
          <PaginationPrevious />
          <PaginationLink href="#" isActive>
            1
          </PaginationLink>
          <PaginationLink href="#">2</PaginationLink>
          <PaginationLink href="#">3</PaginationLink>
          <PaginationNext />
        </Pagination>
      </section>

      <section className="space-y-4">
        <h2 className="text-h4">Progress</h2>
        <div className="max-w-sm space-y-4">
          <Progress value={30} aria-label="Module progress" />
          <Progress value={70} aria-label="Module progress" />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-h4">Search</h2>
        <SearchInput className="max-w-sm" aria-label="Search resources" />
      </section>

      <section className="space-y-4">
        <h2 className="text-h4">Newsletter</h2>
        <NewsletterForm className="max-w-md" />
      </section>

      <section className="space-y-4">
        <h2 className="text-h4">Timeline</h2>
        <Timeline className="max-w-md">
          <TimelineItem>
            <TimelineIndicator>1</TimelineIndicator>
            <TimelineContent>
              <p className="font-medium text-heading">Alphabet &amp; Sounds</p>
              <p className="text-small text-body">
                Recognise and pronounce every Arabic letter correctly.
              </p>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineIndicator>2</TimelineIndicator>
            <TimelineContent>
              <p className="font-medium text-heading">Connected Reading</p>
              <p className="text-small text-body">
                Blend letters into words with correct Tajweed rules.
              </p>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem isLast>
            <TimelineIndicator>3</TimelineIndicator>
            <TimelineContent>
              <p className="font-medium text-heading">Fluent Recitation</p>
              <p className="text-small text-body">
                Recite full passages with confidence and correct rhythm.
              </p>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      </section>

      <section className="space-y-4">
        <h2 className="text-h4">Navigation (Header) &amp; Footer</h2>
        <p className="text-small text-body">
          Shown below at full width, outside the constrained container.
        </p>
      </section>
    </main>

    <div className="border-t-4 border-dashed border-accent">
      <SiteHeader />
      <div className="mx-auto max-w-[1280px] px-6 py-16 text-center text-small text-body">
        (page content would go here)
      </div>
      <SiteFooter />
    </div>
    </>
  );
}
