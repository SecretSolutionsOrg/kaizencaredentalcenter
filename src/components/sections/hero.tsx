import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      {/* TODO: replace with real hero photo (e.g. dentist treating patient) */}
      <Image
        src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=2000&q=80"
        alt="Dentist with patient"
        fill
        priority
        sizes="100vw"
        className="object-cover -z-10"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-sky-700/80 via-sky-600/40 to-sky-400/10" />

      <div className="mx-auto max-w-7xl px-6 pt-40 pb-44 md:pt-48 md:pb-56">
        <div className="max-w-xl text-white">
          <h1 className="font-extrabold uppercase leading-[0.95] tracking-tight text-5xl md:text-6xl">
            Your Perfect
            <br />
            Smile Starts
            <br />
            Here!
          </h1>
          <p className="mt-6 text-lg text-white/90">
            Dental Care for you and your love ones
          </p>
          <div className="mt-8 flex gap-3">
            <Button asChild size="lg" className="rounded-full px-6">
              <Link href="/book">Book Appointment</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full px-6 bg-white/10 text-white border-white/40 hover:bg-white/20 hover:text-white"
            >
              <Link href="#services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <svg
        className="absolute inset-x-0 bottom-0 w-full text-background"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          fill="currentColor"
          d="M0,40 C240,90 480,90 720,55 C960,20 1200,20 1440,55 L1440,90 L0,90 Z"
        />
      </svg>
    </section>
  );
}
