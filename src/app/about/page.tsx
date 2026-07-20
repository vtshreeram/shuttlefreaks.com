import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Camera,
  Compass,
  Heart,
  ShieldCheck,
  Target,
  BusFront,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CATEGORIES } from "@/lib/categories";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why Shuttlefreaks exists — India's first unified, verified directory for travel & hospitality.",
};

const ICON_MAP = {
  "hotels-restaurants": Building2,
  "content-creators": Camera,
  "dmcs-transport": BusFront,
  "job-seekers": Briefcase,
} as const;

export default function AboutPage() {
  return (
    <>
      <section className="ink-band border-b border-ink-foreground/10">
        <div className="container py-14 sm:py-20">
          <p className="font-mono text-[11px] tracking-wide text-ink-foreground/50 mb-4">
            ABOUT · MISSION
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-3xl text-balance">
            India&apos;s travel trade is fragmented. We put it on one route.
          </h1>
          <p className="mt-5 text-lg text-ink-foreground/70 max-w-2xl leading-relaxed">
            Shuttlefreaks is a verified network where hotels, content creators,
            DMCs, transport operators, and hospitality job seekers find each
            other directly — no middlemen, no spam, no wasted hours.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container grid gap-4 lg:grid-cols-3">
          {[
            {
              icon: Target,
              title: "Why we exist",
              body: "Hotel owners kept saying the same thing: finding reliable local suppliers, creators, and operators is a black box. We turn that into a searchable directory.",
            },
            {
              icon: Compass,
              title: "How we work",
              body: "A ₹99 entry fee keeps bots and time-wasters off. Phone and document checks on members. Direct contacts only after registration.",
            },
            {
              icon: Heart,
              title: "What we believe",
              body: "Trust is the moat. The platform should reward real relationships, not engagement metrics. Direct conversations beat marketplace fees.",
            },
          ].map((b) => (
            <Card key={b.title}>
              <CardContent className="p-6">
                <span className="grid h-9 w-9 place-items-center rounded-md border border-border bg-secondary text-primary">
                  <b.icon className="h-4 w-4" />
                </span>
                <h2 className="mt-4 font-display font-semibold text-lg">
                  {b.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {b.body}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="py-14 sm:py-16 border-y border-border bg-secondary/40">
        <div className="container">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Built for four stakeholder groups
            </h2>
            <p className="mt-2 text-muted-foreground">
              Each group has its own category, filters, and listing format.
            </p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((c) => {
              const Icon = ICON_MAP[c.slug];
              return (
                <Card key={c.slug}>
                  <CardContent className="p-5">
                    <span className="grid h-9 w-9 place-items-center rounded-md bg-secondary text-foreground">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="mt-3 font-display font-semibold">{c.label}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {c.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="font-mono text-[11px] tracking-wide text-muted-foreground mb-3">
                TRUST & SAFETY
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Verification, not vanity.
              </h2>
              <p className="mt-3 text-muted-foreground text-lg leading-relaxed">
                Every member is phone-verified. Business profiles can be
                document-verified. Fake listings get rejected fast and
                permanently.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {[
                  "Phone OTP verification at sign-up",
                  "Optional GST / business-doc verification for the badge",
                  "Manual review on every flagged listing",
                  "Member reporting with 24-hour response SLA",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <ShieldCheck className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Card>
              <CardContent className="p-8">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { v: "12,400+", l: "Verified members" },
                    { v: "320+", l: "Cities covered" },
                    { v: "₹99", l: "One-time fee" },
                    { v: "24h", l: "Verification SLA" },
                  ].map((s) => (
                    <div key={s.l}>
                      <p className="font-display text-2xl font-bold text-foreground">
                        {s.v}
                      </p>
                      <p className="font-mono text-[11px] text-muted-foreground mt-1">
                        {s.l}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container">
          <div className="ink-band rounded-lg p-8 sm:p-12 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Ready to join the network?
            </h2>
            <p className="mt-3 text-ink-foreground/65 max-w-xl mx-auto">
              ₹99 gets you verified, listed, and ready to unlock direct
              contacts.
            </p>
            <div className="mt-7 flex justify-center gap-3 flex-wrap">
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
      </section>
    </>
  );
}
