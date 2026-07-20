import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  BusFront,
  Camera,
  Check,
  Hotel,
  Lock,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CATEGORIES } from "@/lib/categories";
import { LISTINGS } from "@/lib/listings";
import { ListingsGrid } from "@/components/listings/listing-card";
import { DirectorySearchBarServer } from "@/components/listings/directory-search-server";

const ICON_MAP = {
  "hotels-restaurants": Hotel,
  "content-creators": Camera,
  "dmcs-transport": BusFront,
  "job-seekers": Briefcase,
} as const;

const ROUTE_CODES = ["HTL", "CRT", "DMC", "JOB"] as const;

export default function HomePage() {
  const featured = LISTINGS.slice(0, 6);

  return (
    <>
      {/* HERO — thesis + search as destination finder */}
      <section className="canvas-grid border-b border-border">
        <div className="container pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] tracking-wide text-muted-foreground mb-4">
              SF · INDIA · VERIFIED TRADE DIRECTORY
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.08] tracking-tight text-balance">
              Direct contacts for travel & hospitality — no middlemen.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed max-w-xl">
              One searchable network of hotels, creators, DMCs & transport, and
              hospitality talent. Browse free. Unlock WhatsApp and phone for a
              one-time{" "}
              <span className="font-mono font-semibold text-foreground">
                ₹99
              </span>
              .
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Button asChild size="xl">
                <Link href="/register">
                  Register — ₹99
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link href="/directory">Browse the directory</Link>
              </Button>
            </div>
          </div>

          {/* Signature: route map of four stops */}
          <div className="mt-12 max-w-3xl">
            <div className="route-line justify-between px-1 sm:px-4">
              {CATEGORIES.map((cat, i) => (
                <div
                  key={cat.slug}
                  className="flex flex-col items-center gap-2 min-w-0"
                >
                  <span className="route-stop" data-active={i === 0 || i === 3} />
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {ROUTE_CODES[i]}
                  </span>
                  <span className="text-[11px] sm:text-xs font-medium text-center leading-tight max-w-[4.5rem] sm:max-w-none">
                    {cat.shortLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 max-w-4xl">
            <Suspense fallback={null}>
              <DirectorySearchBarServer
                initialQ=""
                initialCategory="__all__"
                initialCity="__all__"
                tone="light"
              />
            </Suspense>
          </div>
        </div>
      </section>

      {/* CATEGORIES as route cards */}
      <section className="py-16 sm:py-20">
        <div className="container">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 max-w-3xl">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Four stops on the same route
              </h2>
              <p className="mt-2 text-muted-foreground">
                Every listing sits in one lane — filter by who you need, not by
                who has the loudest ad budget.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat, i) => {
              const Icon = ICON_MAP[cat.slug];
              return (
                <Link
                  key={cat.slug}
                  href={`/directory?category=${cat.slug}`}
                  className="group flex flex-col rounded-lg border border-border bg-card p-5 shadow-card hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="grid h-9 w-9 place-items-center rounded-md bg-secondary text-foreground">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {ROUTE_CODES[i]}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold leading-snug">
                    {cat.label}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">
                    {cat.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    Open {cat.shortLabel}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* VALUE + WAYBILL */}
      <section className="py-16 sm:py-20 border-y border-border bg-secondary/40">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Pay once. Talk directly. Skip the marketplace tax.
              </h2>
              <p className="mt-3 text-muted-foreground text-lg leading-relaxed">
                The ₹99 fee is a filter, not a subscription. It keeps bots and
                cold spam off the network so real operators can reach real
                people.
              </p>
              <ul className="mt-8 space-y-5">
                {[
                  {
                    icon: Lock,
                    title: "WhatsApp & phone on every profile",
                    body: "No lead forms. Reach decision-makers in one tap after you join.",
                  },
                  {
                    icon: BadgeCheck,
                    title: "Phone and document checks",
                    body: "Verified badges only after OTP and optional GST or business docs.",
                  },
                  {
                    icon: MessageCircle,
                    title: "B2B and B2C on one board",
                    body: "Hotels book creators. Creators find properties. DMCs hire drivers.",
                  },
                ].map((f) => (
                  <li key={f.title} className="flex gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-md border border-border bg-card text-primary shrink-0">
                      <f.icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-[15px]">{f.title}</h3>
                      <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">
                        {f.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="/register">
                    Join for ₹99
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/about">How verification works</Link>
                </Button>
              </div>
            </div>

            {/* Waybill / boarding-pass membership card — signature object */}
            <div className="waybill pl-3">
              <div className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-wide text-muted-foreground">
                      MEMBERSHIP WAYBILL
                    </p>
                    <p className="mt-2 font-display text-4xl font-bold tracking-tight">
                      ₹99
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      One-time · not a subscription
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[10px] text-muted-foreground">
                      CODE
                    </p>
                    <p className="font-mono text-sm font-medium mt-1">SF-99</p>
                  </div>
                </div>

                <div className="my-6 border-t border-dashed border-border" />

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { v: "12.4k", l: "Members" },
                    { v: "320+", l: "Cities" },
                    { v: "98%", l: "Verified" },
                  ].map((s) => (
                    <div
                      key={s.l}
                      className="rounded-md border border-border bg-secondary/50 px-3 py-3 text-center"
                    >
                      <p className="font-mono text-base font-semibold">{s.v}</p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {s.l}
                      </p>
                    </div>
                  ))}
                </div>

                <ul className="mt-6 space-y-2.5">
                  {[
                    "Unlock WhatsApp on every profile",
                    "Search 12,400+ verified members",
                    "Featured listing for 30 days",
                    "Priority support on WhatsApp",
                  ].map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-sm"
                    >
                      <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between gap-3 rounded-md bg-ink px-4 py-3 text-ink-foreground">
                  <div>
                    <p className="font-mono text-[10px] text-ink-foreground/50">
                      VALID
                    </p>
                    <p className="text-sm font-medium">Lifetime · all categories</p>
                  </div>
                  <div
                    className="h-8 w-20 opacity-80"
                    aria-hidden
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(90deg, currentColor 0 2px, transparent 2px 4px)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="py-16 sm:py-20">
        <div className="container">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <p className="font-mono text-[11px] tracking-wide text-muted-foreground mb-2">
                RECENTLY VERIFIED
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Live on the board this week
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/directory">
                View all listings
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-8">
            <ListingsGrid listings={featured} />
          </div>
        </div>
      </section>

      {/* STRIP STATS — restrained, mono labels */}
      <section className="border-y border-border bg-card">
        <div className="container py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { v: "12,400+", l: "Active members" },
              { v: "320+", l: "Cities covered" },
              { v: "98.2%", l: "Verification rate" },
              { v: "₹0", l: "Hidden fees" },
            ].map((m) => (
              <div key={m.l} className="text-left sm:text-center">
                <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  {m.v}
                </p>
                <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                  {m.l}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="container">
          <div className="ink-band rounded-lg p-8 sm:p-12">
            <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-center">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                  Your next collab, guest, or hire is one contact away.
                </h2>
                <p className="mt-3 text-ink-foreground/65 text-base max-w-xl leading-relaxed">
                  Join verified hotels, creators, DMCs, and hospitality pros on
                  the only directory built for this trade.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Button asChild variant="accent" size="xl">
                  <Link href="/register">
                    Register — ₹99
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="xl"
                  className="border-ink-foreground/20 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground"
                >
                  <Link href="/directory">Browse first</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
