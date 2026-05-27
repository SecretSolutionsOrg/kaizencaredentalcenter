import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Dentists } from "@/components/sections/dentists";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { CTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <Hero />
      <Services />
      <Dentists />
      <WhyChooseUs />
      <CTA />
    </>
  );
}
