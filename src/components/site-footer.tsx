import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";
import { navLinks, site } from "@/lib/site";

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5H17V4.4C16.6 4.4 15.6 4.3 14.5 4.3c-2.3 0-3.9 1.4-3.9 4v2.2H8V13.5h2.6V21z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-gradient-to-b from-brand-50 to-brand-100">
      <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <BrandLogo />
          <div className="mt-5 flex gap-3">
            <Link
              href={site.social.facebook}
              aria-label="Facebook"
              className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground hover:opacity-90"
            >
              <FacebookIcon className="size-4" />
            </Link>
            <Link
              href={site.social.instagram}
              aria-label="Instagram"
              className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground hover:opacity-90"
            >
              <InstagramIcon className="size-4" />
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-primary">Contact Us</h3>
          <ul className="mt-4 space-y-3 text-sm text-foreground/80">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 text-primary shrink-0" />
              <span>{site.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-primary shrink-0" />
              <a
                href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                className="hover:text-primary"
              >
                {site.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-primary shrink-0" />
              <a href={`mailto:${site.email}`} className="hover:text-primary">
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-primary">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm text-foreground/80">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="uppercase tracking-wide hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col md:flex-row justify-between gap-2 text-xs text-muted-foreground">
          <div>
            © {new Date().getFullYear()} {site.name} {site.tagline}. All rights
            reserved.
          </div>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
