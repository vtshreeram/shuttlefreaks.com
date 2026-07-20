import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Camera,
  Compass,
  Heart,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  BusFront,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
      <section className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-800 text-white">
        <div className="container py-16 sm:py-24">
          <Badge variant="accent" className="mb-4">
            <Sparkles className="h-3 w-3" />
            Our mission
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl text-balance">
            India&apos;s travel & hospitality industry is fragmented.{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-emerald-300 bg-clip-text text-transparent">
              We&apos;re fixing that.
            </span>
          </h1>
          <p className="mt-5 text-lg text-indigo-100/80 max-w-2xl">
            Shuttlefreaks is a single, verified network where hotels, content
            creators, DMCs, transport operators, and hospitality job seekers
            find each other directly — no middlemen, no spam, no wasted hours.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container grid gap-10 lg:grid-cols-3">
          {[
            {
              icon: Target,
              title: "Why we exist",
              body: "Every hotel owner we spoke to had the same complaint — finding reliable local suppliers, creators and operators is a black box. Shuttlefreaks turns that black box into a searchable directory.",
            },
            {
              icon: Compass,
              title: "How we work",
              body: "A ₹99 entry fee keeps bots and time-wasters off the network. Phone and document verification on every member. Direct contacts only after registration.",
            },
            {
              icon: Heart,
              title: "What we believe",
              body: "Trust is the moat. The platform should reward real relationships, not engagement metrics. Direct conversations beat marketplace fees.",
            },
          ].map((b) => (
            <Card key={b.title}>
              <CardContent className="p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                  <b.icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-semibold text-lg">{b.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {b.body}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50/50 border-y border-border">
        <div className="container">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Built for four stakeholder groups
            </h2>
            <p className="mt-3 text-muted-foreground">
              Each group has its own dedicated category, filters and listing
              format.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((c) => {
              const Icon = ICON_MAP[c.slug];
              return (
                <Card key={c.slug}>
                  <CardContent className="p-6">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-indigo-50 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-semibold">{c.label}</h3>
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

      <section className="py-16 sm:py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <Badge variant="outline" className="mb-3">
                <ShieldCheck className="h-3 w-3 text-emerald-600" />
                Trust & safety
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Verification, not vanity.
              </h2>
              <p className="mt-3 text-muted-foreground text-lg">
                Every member is phone-verified. Business profiles are
                document-verified. We reject fake listings fast and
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
                    <ShieldCheck className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Card className="border-border/60">
              <CardContent className="p-8">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { v: "12,400+", l: "Verified members" },
                    { v: "320+", l: "Cities covered" },
                    { v: "₹99", l: "One-time fee" },
                    { v: "24h", l: "Verification SLA" },
                  ].map((s) => (
                    <div key={s.l} className="text-center">
                      <p className="text-2xl font-bold text-primary">{s.v}</p>
                      <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">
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

      <section className="py-16">
        <div className="container">
          <div className="rounded-3xl gradient-cta p-10 sm:p-14 text-primary-foreground text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Ready to join the network?
            </h2>
            <p className="mt-3 text-indigo-100 max-w-xl mx-auto">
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
                className="bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white"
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