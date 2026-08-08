import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/page-header";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about lessons, scheduling, and pricing.",
};

const faqs = [
  {
    question: "What age can my child start?",
    answer:
      "We welcome students from age five, with lessons paced to suit each learner's attention span and ability.",
  },
  {
    question: "Do you teach adults too?",
    answer:
      "Yes — many of our students are adults learning to read Qur'an for the first time, or refining Tajweed they learned informally.",
  },
  {
    question: "How are lessons scheduled?",
    answer:
      "Lessons are booked weekly at a fixed time that works for you and your teacher, with flexibility to reschedule when needed.",
  },
  {
    question: "What do I need for a lesson?",
    answer:
      "A stable internet connection, a device with a camera and microphone, and a mushaf (physical or app) — that's it.",
  },
  {
    question: "Can I switch teachers if it's not the right fit?",
    answer:
      "Yes. Fit matters — if a teacher isn't the right match, let us know and we'll find a better one.",
  },
  {
    question: "How do trial lessons work?",
    answer:
      "Book a free trial through the Book a Trial page. It's a full lesson, not a sales call, so you can judge the teaching style firsthand.",
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHeader
        label="FAQ"
        title="Frequently asked questions"
        description="Can't find what you're looking for? Reach out — we're happy to help."
      />

      <section className="section-spacing">
        <div className="mx-auto max-w-2xl px-6">
          <Accordion type="single" collapsible>
            {faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CTA
        title="Still have questions?"
        description="Send us a message and we'll get back to you within one business day."
        primaryCta={{ label: "Contact Us", href: "/contact" }}
        secondaryCta={{ label: "Book a Free Trial", href: "/book-trial" }}
      />
    </>
  );
}
