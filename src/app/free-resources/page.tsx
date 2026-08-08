import type { Metadata } from "next";
import { Download } from "lucide-react";

import { PageHeader } from "@/components/sections/page-header";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Free Resources",
  description: "Free downloadable worksheets and guides to support Qur'an learning at home.",
};

const downloads = [
  {
    title: "Arabic Alphabet Tracing Sheet",
    description: "A printable worksheet for practising letter shapes and connections.",
    format: "PDF · 4 pages",
  },
  {
    title: "Tajweed Rules Quick Reference",
    description: "A one-page summary of the core Tajweed rules for quick review.",
    format: "PDF · 1 page",
  },
  {
    title: "30-Day Home Reading Tracker",
    description: "A simple printable chart to build a consistent daily habit.",
    format: "PDF · 2 pages",
  },
];

export default function FreeResourcesPage() {
  return (
    <>
      <PageHeader
        label="Free Resources"
        title="Free downloads to support learning at home"
        description="No sign-up required — practical worksheets you can print and use today."
      />

      <section className="section-spacing">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {downloads.map((item) => (
              <Card key={item.title} className="flex flex-col">
                <CardHeader className="flex-1">
                  <Badge variant="success" className="w-fit">
                    Free
                  </Badge>
                  <CardTitle className="text-h4">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                  <p className="text-small text-body">{item.format}</p>
                </CardHeader>
                <div className="px-6 pb-6">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="size-4" strokeWidth={2} />
                    Download
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
