"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { navLinks, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" aria-label={`${site.name} home`}>
          <BrandLogo variant="light" />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/90 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Button asChild size="sm" className="rounded-full px-5">
            <Link href="/book">BOOK APPOINTMENTS</Link>
          </Button>
        </nav>

        <button
          type="button"
          className="md:hidden text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <div
        className={cn(
          "md:hidden overflow-hidden transition-[max-height] duration-200 ease-out",
          open ? "max-h-80" : "max-h-0",
        )}
      >
        <div className="mx-4 mb-4 rounded-2xl bg-white/95 backdrop-blur p-4 shadow-lg">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-foreground hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
            <Button asChild size="sm" className="rounded-full mt-1">
              <Link href="/book" onClick={() => setOpen(false)}>
                BOOK APPOINTMENTS
              </Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}

