import Link from "next/link";
import { Instagram, Linkedin, Twitter } from "lucide-react";

function BrandMark() {
  return (
    <span
      className="relative grid h-8 w-8 place-items-center rounded-md bg-ink-foreground/10 text-ink-foreground"
      aria-hidden
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="3" cy="8" r="2" fill="currentColor" />
        <circle cx="13" cy="8" r="2" fill="currentColor" />
        <path
          d="M5 8h6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 ink-band">
      <div className="container py-12 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 font-display text-base font-semibold tracking-tight">
            <BrandMark />
            <span>Shuttlefreaks</span>
          </div>
          <p className="mt-3 max-w-md text-sm text-ink-foreground/65 leading-relaxed">
            Verified contacts for India&apos;s travel and hospitality trade —
            hotels, creators, DMCs, and job seekers on one route.
          </p>
          <div className="mt-5 flex items-center gap-2">
            <Link
              href="#"
              aria-label="Instagram"
              className="grid h-9 w-9 place-items-center rounded-md border border-ink-foreground/15 text-ink-foreground/70 hover:bg-ink-foreground/10 hover:text-ink-foreground transition-colors"
            >
              <Instagram className="h-4 w-4" />
            </Link>
            <Link
              href="#"
              aria-label="LinkedIn"
              className="grid h-9 w-9 place-items-center rounded-md border border-ink-foreground/15 text-ink-foreground/70 hover:bg-ink-foreground/10 hover:text-ink-foreground transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </Link>
            <Link
              href="#"
              aria-label="Twitter"
              className="grid h-9 w-9 place-items-center rounded-md border border-ink-foreground/15 text-ink-foreground/70 hover:bg-ink-foreground/10 hover:text-ink-foreground transition-colors"
            >
              <Twitter className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div>
          <p className="font-mono text-[11px] tracking-wide text-ink-foreground/45 mb-3">
            EXPLORE
          </p>
          <ul className="space-y-2 text-sm text-ink-foreground/70">
            <li>
              <Link href="/directory" className="hover:text-ink-foreground">
                Directory
              </Link>
            </li>
            <li>
              <Link
                href="/directory?category=hotels-restaurants"
                className="hover:text-ink-foreground"
              >
                Hotels & Restaurants
              </Link>
            </li>
            <li>
              <Link
                href="/directory?category=content-creators"
                className="hover:text-ink-foreground"
              >
                Content Creators
              </Link>
            </li>
            <li>
              <Link
                href="/directory?category=dmcs-transport"
                className="hover:text-ink-foreground"
              >
                DMCs & Transport
              </Link>
            </li>
            <li>
              <Link
                href="/directory?category=job-seekers"
                className="hover:text-ink-foreground"
              >
                Job Seekers
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] tracking-wide text-ink-foreground/45 mb-3">
            COMPANY
          </p>
          <ul className="space-y-2 text-sm text-ink-foreground/70">
            <li>
              <Link href="/about" className="hover:text-ink-foreground">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-ink-foreground">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-ink-foreground">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-ink-foreground">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="container py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="text-xs text-ink-foreground/45">
            © {new Date().getFullYear()} Shuttlefreaks Technologies Pvt. Ltd.
          </p>
          <p className="font-mono text-[11px] text-ink-foreground/40">
            Bengaluru · UPI · Card · NetBanking
          </p>
        </div>
      </div>
    </footer>
  );
}
