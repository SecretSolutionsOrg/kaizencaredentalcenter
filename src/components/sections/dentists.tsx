import Image from "next/image";

import { Card } from "@/components/ui/card";
import { dentists, featuredDentists } from "@/lib/site";
import { BrandLogo } from "@/components/brand-logo";

export function Dentists() {
  return (
    <section id="dentists" className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            Meet Our Expert Dentists
          </h2>
          <p className="mt-2 text-muted-foreground">
            Dedicated to Your Healthy Smile
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {dentists.map((d) => (
              <Card
                key={d.name}
                className="flex flex-row items-center gap-3 p-4 border-border/60 bg-gradient-to-r from-brand-50 to-white"
              >
                <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
                  <BrandLogo variant="default" className="[&>svg]:size-6 [&>div]:hidden" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">{d.name}</div>
                  <div className="text-xs text-muted-foreground">{d.role}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] relative rounded-2xl overflow-hidden bg-gradient-to-br from-brand-100 to-brand-50">
            {/* TODO: replace with team photo of the dentists */}
            <Image
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80"
              alt="Kaizen Care dental team"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-3 mt-4">
            {featuredDentists.map((d) => (
              <div
                key={d.name}
                className="rounded-xl bg-white p-3 text-center shadow-sm ring-1 ring-border/60"
              >
                <div className="text-xs font-semibold text-primary">
                  {d.name}
                </div>
                <div className="text-[10px] text-muted-foreground mt-0.5">
                  {d.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
