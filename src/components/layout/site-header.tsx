"use client";

import * as React from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import type { NavItem } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerTitle,
  DrawerClose,
} from "@/components/ui/drawer";

const primaryNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Learning Method", href: "/learning-method" },
  { label: "Resources", href: "/resources" },
  { label: "FAQ", href: "/faq" },
];

/**
 * SiteHeader
 * ---------------------------------------------------------------
 * Sticky top navigation. Desktop shows the full nav inline; below
 * the `md` breakpoint it collapses into a `Drawer`-based menu.
 * Consumes `siteConfig` for the brand name rather than hardcoding
 * it, and `NavItem` (see `src/types`) so nav data can later move to
 * `src/data` without changing this component.
 */
function SiteHeader() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-6">
        <Link href="/" className="text-h4 font-semibold text-heading">
          {siteConfig.shortName}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-small font-medium text-body transition-colors duration-fast ease-standard hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button asChild variant="outline" size="sm">
            <Link href="/contact">Contact</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/book-trial">Book a Trial</Link>
          </Button>
        </div>

        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerTrigger asChild>
            <button
              type="button"
              aria-label="Open menu"
              className={cn(
                "flex size-11 items-center justify-center rounded-button text-heading md:hidden",
              )}
            >
              <Menu className="size-6" strokeWidth={2} />
            </button>
          </DrawerTrigger>
          <DrawerContent side="right">
            <DrawerTitle>Menu</DrawerTitle>
            <nav aria-label="Primary" className="flex flex-col gap-1">
              {primaryNav.map((item) => (
                <DrawerClose asChild key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-sm px-2 py-3 text-body font-medium text-heading hover:bg-muted"
                  >
                    {item.label}
                  </Link>
                </DrawerClose>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-3">
              <Button asChild variant="outline">
                <Link href="/contact">Contact</Link>
              </Button>
              <Button asChild>
                <Link href="/book-trial">Book a Trial</Link>
              </Button>
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    </header>
  );
}

export { SiteHeader };
