import Link from "next/link";
import { Sparkles, Shield, Smile, Bone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { services } from "@/lib/site";

const ICONS = [Sparkles, Shield, Smile, Bone];

export function Services() {
  return (
    <section id="services" className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            Our Services
          </h2>
          <p className="mt-2 text-muted-foreground">Comprehensive Dental Care</p>
        </div>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Card
                key={service.slug}
                className="border-border/60 shadow-sm bg-gradient-to-b from-brand-50 to-white"
              >
                <CardContent className="flex flex-col items-center text-center px-4 py-8">
                  <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-white shadow-inner ring-1 ring-border/60">
                    <Icon className="size-8 text-primary" strokeWidth={1.5} />
                  </div>
                  <div className="text-sm font-semibold uppercase tracking-wide text-primary">
                    {service.name}
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {service.blurb}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Button asChild className="rounded-full px-6">
            <Link href="/book">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
