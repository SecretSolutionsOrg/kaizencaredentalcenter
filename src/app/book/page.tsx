import Link from "next/link";
import { ArrowLeft, Clock, Mail, MapPin, Phone } from "lucide-react";

import { BookingForm } from "@/components/booking-form";
import { BrandLogo } from "@/components/brand-logo";
import { Card, CardContent } from "@/components/ui/card";
import { site } from "@/lib/site";

export const metadata = {
  title: `Book an appointment | ${site.name}`,
  description: `Schedule a visit with ${site.name} ${site.tagline}.`,
};

export default function BookPage() {
  return (
    <div className="bg-gradient-to-b from-brand-50 via-background to-background min-h-[calc(100vh-1px)]">
      <header className="mx-auto max-w-7xl px-6 py-6 flex items-center justify-between">
        <Link href="/" aria-label={`${site.name} home`}>
          <BrandLogo />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="size-4" /> Back to site
        </Link>
      </header>

      <div className="mx-auto max-w-5xl px-6 pb-20 pt-6 grid lg:grid-cols-[1.4fr_1fr] gap-10">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-primary">
            Book your appointment
          </h1>
          <p className="mt-2 text-muted-foreground">
            Tell us a bit about yourself and we&apos;ll reach out to confirm
            your booking.
          </p>

          <Card className="mt-8 border-border/60">
            <CardContent className="p-6 md:p-8">
              <BookingForm />
            </CardContent>
          </Card>
        </div>

        <aside className="space-y-4">
          <Card className="border-border/60 bg-gradient-to-b from-brand-50 to-white">
            <CardContent className="p-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="size-4 mt-0.5 text-primary shrink-0" />
                <span>{site.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="size-4 text-primary shrink-0" />
                <span>{site.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="size-4 text-primary shrink-0" />
                <span>{site.email}</span>
              </div>
              <div className="flex items-start gap-3 text-muted-foreground">
                <Clock className="size-4 mt-0.5 text-primary shrink-0" />
                <div>
                  Mon – Sat: 9:00 AM – 6:00 PM
                  <br />
                  Sun: Closed
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/60">
            <CardContent className="p-6 text-sm text-muted-foreground">
              Walk-ins welcome, but appointments are recommended to minimize
              wait time. We&apos;ll confirm your slot via phone or email within
              24 hours.
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
