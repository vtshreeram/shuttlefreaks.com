"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Building2,
  Camera,
  CheckCircle2,
  CreditCard,
  Loader2,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet,
  Briefcase,
  Building,
  CalendarCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES } from "@/lib/categories";

type Stage = "form" | "payment" | "success";

export function RegistrationPageClient() {
  const [stage, setStage] = React.useState<Stage>("form");
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [category, setCategory] = React.useState<string>(CATEGORIES[0].slug);
  const [city, setCity] = React.useState("");
  const [referral, setReferral] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [paymentMethod, setPaymentMethod] = React.useState("upi");
  const [paymentSubmitting, setPaymentSubmitting] = React.useState(false);

  const valid =
    name.trim().length >= 2 &&
    /^\+?\d{10,12}$/.test(phone.replace(/\s/g, "")) &&
    city.trim().length >= 2;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setStage("payment");
    }, 700);
  }

  function handlePay() {
    setPaymentSubmitting(true);
    setTimeout(() => {
      setPaymentSubmitting(false);
      setStage("success");
    }, 1500);
  }

  return (
    <section className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-800 text-white">
      <div className="container py-10 sm:py-16">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="text-indigo-100 hover:text-white hover:bg-white/10 mb-6"
        >
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </Button>

        <div className="grid gap-10 lg:grid-cols-[1fr_440px] lg:gap-14 items-start">
          {/* Left: pitch */}
          <div className="lg:py-6">
            <Badge variant="accent" className="mb-4">
              <Sparkles className="h-3 w-3" />
              Join in 90 seconds
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
              One fee.{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-emerald-300 bg-clip-text text-transparent">
                Every contact
              </span>{" "}
              on the directory.
            </h1>
            <p className="mt-4 text-indigo-100/80 text-lg max-w-xl">
              ₹99 is a one-time registration fee. No subscription. No hidden
              charges. Pay once, unlock direct WhatsApp, phone and email on
              every profile — forever.
            </p>

            <ul className="mt-8 space-y-4 max-w-md">
              {[
                {
                  icon: BadgeCheck,
                  title: "Verified badge from day one",
                  body: "Phone & document verification done within 24 hours.",
                },
                {
                  icon: Building2,
                  title: "Searchable by hotels, creators, DMCs, job seekers",
                  body: "Your profile shows up in front of the people who need you.",
                },
                {
                  icon: Lock,
                  title: "Your contact stays private until you unlock",
                  body: "Inbound enquiries only — no spam, no scraping.",
                },
              ].map((f) => (
                <li key={f.title} className="flex gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30 shrink-0">
                    <f.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-medium">{f.title}</p>
                    <p className="text-sm text-indigo-100/70">{f.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid grid-cols-3 gap-3 max-w-md">
              {[
                { v: "12,400+", l: "Members" },
                { v: "320+", l: "Cities" },
                { v: "98.2%", l: "Verified" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-xl border border-white/10 bg-white/5 p-4 text-center"
                >
                  <p className="text-xl font-bold">{s.v}</p>
                  <p className="text-[10px] uppercase tracking-wider opacity-70 mt-1">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form card */}
          <Card className="bg-card text-foreground border-0 shadow-2xl shadow-black/40">
            <CardContent className="p-6 sm:p-8">
              {stage === "form" && (
                <>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-600/15 text-emerald-700">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="font-semibold">Create your account</h2>
                      <p className="text-xs text-muted-foreground">
                        Step 1 of 2 · Your details
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="r-name">Full name / business name</Label>
                      <Input
                        id="r-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Anaya Hospitality"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="r-phone">WhatsApp number</Label>
                      <Input
                        id="r-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXX12"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label>I am a</Label>
                        <Select value={category} onValueChange={setCategory}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {CATEGORIES.map((c) => (
                              <SelectItem key={c.slug} value={c.slug}>
                                {c.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="r-city">City</Label>
                        <Input
                          id="r-city"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="e.g. Goa"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="r-referral" className="text-muted-foreground">
                        Referral code (optional)
                      </Label>
                      <Input
                        id="r-referral"
                        value={referral}
                        onChange={(e) => setReferral(e.target.value)}
                        placeholder="From a friend?"
                      />
                    </div>

                    <div className="rounded-lg bg-secondary/60 p-3 text-xs text-muted-foreground flex items-start gap-2">
                      <Lock className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                      Your details stay private. We&apos;ll never share your
                      WhatsApp with non-registered users.
                    </div>

                    <Button
                      type="submit"
                      variant="accent"
                      size="lg"
                      className="w-full"
                      disabled={!valid || submitting}
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Securing your slot…
                        </>
                      ) : (
                        <>
                          Continue to Payment · ₹99
                          <Wallet className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </>
              )}

              {stage === "payment" && (
                <>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                        <Smartphone className="h-5 w-5" />
                      </span>
                      <div>
                        <h2 className="font-semibold">Pay ₹99</h2>
                        <p className="text-xs text-muted-foreground">
                          Step 2 of 2 · Razorpay checkout
                        </p>
                      </div>
                    </div>
                    <div className="rounded-md bg-secondary px-3 py-1.5 text-sm font-semibold">
                      ₹99.00
                    </div>
                  </div>

                  <Tabs value={paymentMethod} onValueChange={setPaymentMethod}>
                    <TabsList className="grid grid-cols-3 w-full">
                      <TabsTrigger value="upi">
                        <Smartphone className="h-3.5 w-3.5" />
                        UPI
                      </TabsTrigger>
                      <TabsTrigger value="card">
                        <CreditCard className="h-3.5 w-3.5" />
                        Card
                      </TabsTrigger>
                      <TabsTrigger value="netbanking">
                        <Building className="h-3.5 w-3.5" />
                        Net Banking
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value="upi" className="space-y-3 pt-3">
                      <Input placeholder="yourname@upi" />
                      <p className="text-xs text-muted-foreground">
                        Open any UPI app · Approve the collect request · Done.
                      </p>
                    </TabsContent>
                    <TabsContent value="card" className="space-y-3 pt-3">
                      <Input placeholder="1234 5678 9012 3456" />
                      <div className="grid grid-cols-2 gap-3">
                        <Input placeholder="MM / YY" />
                        <Input placeholder="CVV" />
                      </div>
                    </TabsContent>
                    <TabsContent value="netbanking" className="space-y-3 pt-3">
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose your bank" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sbi">State Bank of India</SelectItem>
                          <SelectItem value="hdfc">HDFC Bank</SelectItem>
                          <SelectItem value="icici">ICICI Bank</SelectItem>
                          <SelectItem value="axis">Axis Bank</SelectItem>
                          <SelectItem value="kotak">Kotak Mahindra</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-muted-foreground">
                        You&apos;ll be redirected to your bank to authorise.
                      </p>
                    </TabsContent>
                  </Tabs>

                  <div className="mt-5 rounded-lg border border-border bg-secondary/40 p-3 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>₹99.00</span>
                    </div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-muted-foreground">GST</span>
                      <span className="text-emerald-700">Included</span>
                    </div>
                    <div className="border-t border-border my-2" />
                    <div className="flex items-center justify-between font-semibold">
                      <span>Total payable</span>
                      <span>₹99.00</span>
                    </div>
                  </div>

                  <Button
                    onClick={handlePay}
                    disabled={paymentSubmitting}
                    variant="accent"
                    size="lg"
                    className="w-full mt-4"
                  >
                    {paymentSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Processing on Razorpay…
                      </>
                    ) : (
                      <>
                        <Wallet className="h-4 w-4" />
                        Pay ₹99 Securely
                      </>
                    )}
                  </Button>
                  <button
                    onClick={() => setStage("form")}
                    className="block mx-auto mt-3 text-xs text-muted-foreground hover:text-foreground"
                  >
                    ← Edit details
                  </button>
                </>
              )}

              {stage === "success" && (
                <div className="text-center py-2">
                  <div className="mx-auto h-16 w-16 rounded-full bg-emerald-500/15 grid place-items-center ring-4 ring-emerald-500/20">
                    <CheckCircle2 className="h-9 w-9 text-emerald-600" />
                  </div>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight">
                    You&apos;re in 🎉
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Welcome, {name.split(" ")[0] || "friend"}. We&apos;ve sent a
                    receipt + verification link to{" "}
                    <span className="font-semibold text-foreground">{phone}</span>.
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left text-xs">
                    {[
                      { i: CalendarCheck, t: "Verify on WhatsApp" },
                      { i: Building2, t: "Complete your profile (5 min)" },
                      { i: Sparkles, t: "Unlock & contact members" },
                    ].map((s, idx) => (
                      <div
                        key={s.t}
                        className="rounded-lg border border-border bg-secondary/50 p-3"
                      >
                        <div className="text-[10px] uppercase tracking-wider text-emerald-700 font-semibold">
                          Step {idx + 1}
                        </div>
                        <s.i className="h-4 w-4 mt-1 text-emerald-700" />
                        <div className="mt-1 font-medium">{s.t}</div>
                      </div>
                    ))}
                  </div>

                  <Button asChild variant="accent" size="lg" className="mt-6 w-full">
                    <Link href="/directory">Start exploring</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}