import { HeartPulse, Sparkles, Sofa, Stethoscope } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { benefits } from "@/lib/site";

const ICONS = [HeartPulse, Sparkles, Sofa, Stethoscope];

export function WhyChooseUs() {
  return (
    <section id="about" className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            Why Choose Kaizen Care?
          </h2>
          <p className="mt-2 text-muted-foreground">
            Dental Care for you and your love ones
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((b, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Card
                key={b.title}
                className="border-border/60 bg-gradient-to-b from-brand-50 to-white"
              >
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-white ring-1 ring-border/60">
                    <Icon className="size-7 text-primary" strokeWidth={1.5} />
                  </div>
                  <div className="font-semibold text-primary">{b.title}</div>
                  <p className="mt-2 text-xs text-muted-foreground">{b.body}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
