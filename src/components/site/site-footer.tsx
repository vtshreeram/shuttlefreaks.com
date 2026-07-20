import Link from "next/link";
import { Sparkles, Instagram, Linkedin, Twitter } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-slate-50/50 mt-24">
      <div className="container py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground">
              <Sparkles className="h-4 w-4" />
            </span>
            <span>Shuttlefreaks</span>
          </div>
          <p className="mt-3 max-w-md text-sm text-muted-foreground leading-relaxed">
            The unified, verified directory connecting India&apos;s travel and
            hospitality ecosystem — hotels, creators, DMCs and job seekers in
            one searchable network.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <Link
              href="#"
              aria-label="Instagram"
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-background hover:bg-secondary transition-colors"
            >
              <Instagram className="h-4 w-4" />
            </Link>
            <Link
              href="#"
              aria-label="LinkedIn"
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-background hover:bg-secondary transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </Link>
            <Link
              href="#"
              aria-label="Twitter"
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-background hover:bg-secondary transition-colors"
            >
              <Twitter className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold mb-3">Explore</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/directory" className="hover:text-foreground">
                Directory
              </Link>
            </li>
            <li>
              <Link href="/directory?category=hotels-restaurants" className="hover:text-foreground">
                Hotels & Restaurants
              </Link>
            </li>
            <li>
              <Link href="/directory?category=content-creators" className="hover:text-foreground">
                Content Creators
              </Link>
            </li>
            <li>
              <Link href="/directory?category=dmcs-transport" className="hover:text-foreground">
                DMCs & Transport
              </Link>
            </li>
            <li>
              <Link href="/directory?category=job-seekers" className="hover:text-foreground">
                Job Seekers
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold mb-3">Company</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/about" className="hover:text-foreground">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-foreground">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-foreground">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-foreground">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Shuttlefreaks Technologies Pvt. Ltd.
            All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Made with care in Bengaluru · UPI · Card · NetBanking
          </p>
        </div>
      </div>
    </footer>
  );
}