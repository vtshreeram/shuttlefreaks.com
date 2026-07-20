import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Briefcase,
  BusFront,
  Camera,
  CheckCircle2,
  Hotel,
  Lock,
  MessageCircle,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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

export default function HomePage() {
  const featured = LISTINGS.slice(0, 6);

  return (
    <>
      {/* HERO */}
      <section className="relative gradient-hero">
        <div className="container pt-16 pb-20 sm:pt-24 sm:pb-28">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-5 px-3 py-1.5 text-xs">
              <Sparkles className="h-3 w-3 text-emerald-600" />
              India&apos;s first verified directory for travel & hospitality
            </Badge>
            <h1 className="text-balance text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-primary">
              The Unified Directory for{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent">
                Travel & Hospitality
              </span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground text-balance leading-relaxed">
              One verified network connecting hotels, content creators, DMCs &
              transport, and job seekers. Direct WhatsApp. No middlemen.
              Just{" "}
              <span className="font-semibold text-foreground">₹99</span>{" "}
              lifetime access.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                asChild
                variant="accent"
                size="xl"
                className="w-full sm:w-auto"
              >
                <Link href="/register">
                  Register & Join Network — ₹99
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="xl"
                className="w-full sm:w-auto"
              >
                <Link href="/directory">Browse the Directory</Link>
              </Button>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Free to browse · Pay only when you need direct contacts
            </p>
          </div>

          {/* Search teaser */}
          <div className="mt-12 mx-auto max-w-5xl">
            <Suspense fallback={null}>
              <DirectorySearchBarServer
                initialQ=""
                initialCategory="__all__"
                initialCity="__all__"
              />
            </Suspense>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Try filtering by category and city — see how the network is
              structured.
            </p>
          </div>
        </div>
      </section>

      {/* STAKEHOLDER GRID */}
      <section className="py-20 sm:py-24 bg-background">
        <div className="container">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Built for every player in travel & hospitality
            </h2>
            <p className="mt-3 text-muted-foreground text-lg">
              Whether you run a beach resort, shoot travel reels, or shuttle
              tourists across the Himalayas — there&apos;s a place for you here.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.slug];
              return (
                <Link
                  key={cat.slug}
                  href={`/directory?category=${cat.slug}`}
                  className="group relative rounded-2xl border border-border bg-card p-6 hover:border-primary/30 hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-50 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Icon className="h-5 w-5" />
                    </span>
                    <Badge variant="outline" className="text-[10px]">
                      {cat.shortLabel}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-lg leading-snug">
                    {cat.label}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {cat.description}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 group-hover:gap-2.5 transition-all">
                    Explore {cat.shortLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY JOIN / VALUE */}
      <section className="py-20 sm:py-24 bg-slate-50/50 border-y border-border">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <Badge variant="accent" className="mb-4">
                Why ₹99
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Pay once. Connect directly. Skip the middlemen.
              </h2>
              <p className="mt-3 text-muted-foreground text-lg">
                We charge a tiny entry fee to keep bots, spam and time-wasters
                off the platform. Real members only. Real conversations only.
              </p>
              <div className="mt-8 space-y-5">
                {[
                  {
                    icon: Lock,
                    title: "Direct WhatsApp & phone",
                    body: "No forms to fill, no emails to wait for. Reach decision-makers in one tap.",
                  },
                  {
                    icon: BadgeCheck,
                    title: "Verified badges on every profile",
                    body: "Phone, GST and document verification on every member you contact.",
                  },
                  {
                    icon: MessageCircle,
                    title: "B2B and B2C in one place",
                    body: "Hotels booking creators, creators finding hotels, DMCs hiring drivers.",
                  },
                ].map((f) => (
                  <div key={f.title} className="flex gap-4">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-50 text-emerald-700 shrink-0">
                      <f.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h4 className="font-semibold">{f.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {f.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild variant="accent" size="lg">
                  <Link href="/register">
                    Join for ₹99
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/about">Read our story</Link>
                </Button>
              </div>
            </div>

            <Card className="overflow-hidden border-border/60 shadow-xl shadow-indigo-950/5">
              <CardContent className="p-0">
                <div className="gradient-cta p-7 text-primary-foreground">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-wider opacity-70">
                        Registration fee
                      </p>
                      <p className="mt-1 text-5xl font-bold">₹99</p>
                    </div>
                    <div className="text-right text-xs opacity-80">
                      <p>One-time</p>
                      <p>Not a subscription</p>
                    </div>
                  </div>
                  <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                    {[
                      { v: "12,400+", l: "Members" },
                      { v: "320+", l: "Cities" },
                      { v: "98%", l: "Verified" },
                    ].map((s) => (
                      <div
                        key={s.l}
                        className="rounded-lg bg-white/10 px-3 py-3 backdrop-blur"
                      >
                        <p className="text-lg font-semibold">{s.v}</p>
                        <p className="text-[10px] uppercase tracking-wider opacity-80 mt-0.5">
                          {s.l}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-7 space-y-3">
                  {[
                    "Unlock direct WhatsApp on every profile",
                    "Search & filter 12,400+ verified members",
                    "Featured listing on your category for 30 days",
                    "Priority support on WhatsApp",
                  ].map((line) => (
                    <div key={line} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section className="py-20 sm:py-24">
        <div className="container">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <Badge variant="outline" className="mb-3">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                Featured this week
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Recently verified members
              </h2>
              <p className="mt-2 text-muted-foreground">
                A live preview of who&apos;s joining the network right now.
              </p>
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

      {/* SOCIAL PROOF / COUNTERS */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { v: "12,400+", l: "Active members" },
              { v: "320+", l: "Cities covered" },
              { v: "98.2%", l: "Verification rate" },
              { v: "₹0", l: "Hidden fees, ever" },
            ].map((m) => (
              <div key={m.l}>
                <p className="text-3xl sm:text-4xl font-bold tracking-tight">
                  {m.v}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider opacity-70">
                  {m.l}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="py-20">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl gradient-cta p-10 sm:p-14 text-primary-foreground">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-400 via-transparent to-transparent" />
            <div className="relative grid lg:grid-cols-[1fr_auto] gap-8 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Your next collaboration, guest, or job is one tap away.
                </h2>
                <p className="mt-3 text-indigo-100 text-lg max-w-xl">
                  Join 12,400+ verified hotels, creators, DMCs and hospitality
                  professionals on the only directory built for our industry.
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
                  className="bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white"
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