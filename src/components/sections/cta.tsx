import Link from "next/link";

import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="bg-background pt-10 pb-20">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary">
          Book Your Appointment Today!
        </h2>
        <p className="mt-3 text-muted-foreground">
          Ready to experience exceptional dental care? Contact us today to
          schedule an appointment.
        </p>
        <div className="mt-6">
          <Button asChild size="lg" className="rounded-full px-6">
            <Link href="/book">BOOK APPOINTMENTS</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
