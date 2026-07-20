"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Building2,
  CheckCircle2,
  CreditCard,
  Loader2,
  Lock,
  ShieldCheck,
  Smartphone,
  Wallet,
  Building,
  CalendarCheck,
  MessageCircle,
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
    <section className="min-h-[calc(100vh-3.5rem)] canvas-grid">
      <div className="container py-10 sm:py-14">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-foreground mb-6"
        >
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </Button>

        <div className="grid gap-10 lg:grid-cols-[1fr_440px] lg:gap-14 items-start">
          <div className="lg:py-4">
            <p className="font-mono text-[11px] tracking-wide text-muted-foreground mb-4">
              REGISTER · SF-99 · ~90 SEC
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
              One fee. Every contact on the directory.
            </h1>
            <p className="mt-4 text-muted-foreground text-lg max-w-xl leading-relaxed">
              ₹99 is a one-time registration fee. No subscription. No hidden
              charges. Pay once, unlock WhatsApp, phone and email on every
              profile.
            </p>

            <ul className="mt-8 space-y-4 max-w-md">
              {[
                {
                  icon: BadgeCheck,
                  title: "Verified badge from day one",
                  body: "Phone & document checks done within 24 hours.",
                },
                {
                  icon: Building2,
                  title: "Searchable across all four lanes",
                  body: "Hotels, creators, DMCs, and job seekers see your profile.",
                },
                {
                  icon: Lock,
                  title: "Contacts stay private until unlock",
                  body: "Inbound enquiries only — no spam, no scraping.",
                },
              ].map((f) => (
                <li key={f.title} className="flex gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-md border border-border bg-card text-primary shrink-0">
                    <f.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-medium text-[15px]">{f.title}</p>
                    <p className="text-sm text-muted-foreground">{f.body}</p>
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
                  className="rounded-md border border-border bg-card p-4 text-center shadow-card"
                >
                  <p className="font-display text-xl font-bold">{s.v}</p>
                  <p className="font-mono text-[10px] text-muted-foreground mt-1">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <Card className="shadow-soft">
            <CardContent className="p-6 sm:p-8">
              {stage === "form" && (
                <>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 text-primary">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="font-display font-semibold">
                        Create your account
                      </h2>
                      <p className="font-mono text-[11px] text-muted-foreground">
                        Step 1 of 2 · Details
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
                      <Label
                        htmlFor="r-referral"
                        className="text-muted-foreground"
                      >
                        Referral code (optional)
                      </Label>
                      <Input
                        id="r-referral"
                        value={referral}
                        onChange={(e) => setReferral(e.target.value)}
                        placeholder="From a friend?"
                      />
                    </div>

                    <div className="rounded-md bg-secondary/70 p-3 text-xs text-muted-foreground flex items-start gap-2">
                      <Lock className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                      Your details stay private. We never share WhatsApp with
                      non-registered users.
                    </div>

                    <Button
                      type="submit"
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
                          Continue to payment · ₹99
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
                      <span className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 text-primary">
                        <Smartphone className="h-5 w-5" />
                      </span>
                      <div>
                        <h2 className="font-display font-semibold">Pay ₹99</h2>
                        <p className="font-mono text-[11px] text-muted-foreground">
                          Step 2 of 2 · Checkout
                        </p>
                      </div>
                    </div>
                    <div className="rounded-md bg-secondary px-3 py-1.5 font-mono text-sm font-semibold">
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

                  <div className="mt-5 rounded-md border border-border bg-secondary/40 p-3 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-mono">₹99.00</span>
                    </div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-muted-foreground">GST</span>
                      <span className="text-primary">Included</span>
                    </div>
                    <div className="border-t border-border my-2" />
                    <div className="flex items-center justify-between font-semibold">
                      <span>Total payable</span>
                      <span className="font-mono">₹99.00</span>
                    </div>
                  </div>

                  <Button
                    onClick={handlePay}
                    disabled={paymentSubmitting}
                    size="lg"
                    className="w-full mt-4"
                  >
                    {paymentSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Processing…
                      </>
                    ) : (
                      <>
                        <Wallet className="h-4 w-4" />
                        Pay ₹99 securely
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
                  <div className="mx-auto h-14 w-14 rounded-md bg-primary/10 grid place-items-center">
                    <CheckCircle2 className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold tracking-tight">
                    You&apos;re on the board
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Welcome, {name.split(" ")[0] || "friend"}. Receipt and
                    verification link sent to{" "}
                    <span className="font-semibold text-foreground">
                      {phone}
                    </span>
                    .
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left text-xs">
                    {[
                      { i: CalendarCheck, t: "Verify on WhatsApp" },
                      { i: Building2, t: "Complete your profile" },
                      { i: MessageCircle, t: "Unlock & contact" },
                    ].map((s, idx) => (
                      <div
                        key={s.t}
                        className="rounded-md border border-border bg-secondary/50 p-3"
                      >
                        <div className="font-mono text-[10px] text-primary font-medium">
                          Step {idx + 1}
                        </div>
                        <s.i className="h-4 w-4 mt-1.5 text-primary" />
                        <div className="mt-1 font-medium">{s.t}</div>
                      </div>
                    ))}
                  </div>

                  <Button asChild size="lg" className="mt-6 w-full">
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
