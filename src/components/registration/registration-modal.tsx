"use client";

import * as React from "react";
import {
  CheckCircle2,
  Loader2,
  Lock,
  ShieldCheck,
  Smartphone,
  Wallet,
  CreditCard,
  Building2,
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
import { CATEGORIES } from "@/lib/categories";

type Stage = "form" | "payment" | "success";

interface RegistrationModalProps {
  from?: string;
  onDone?: () => void;
}

export function RegistrationModal({ from, onDone }: RegistrationModalProps) {
  const [stage, setStage] = React.useState<Stage>("form");
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [category, setCategory] = React.useState<string>(CATEGORIES[0].slug);
  const [city, setCity] = React.useState("");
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
    <div className="bg-card text-foreground">
      <div className="p-6 sm:p-8">
        {stage === "form" && (
          <>
            <div className="flex items-center gap-3 mb-5">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 text-primary">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-lg font-semibold tracking-tight">
                  Join the verified network
                </h2>
                <p className="font-mono text-[11px] text-muted-foreground">
                  ₹99 one-time · Lifetime access
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="name">Full name</Label>
                <Input
                  id="name"
                  autoComplete="name"
                  placeholder="e.g. Anaya Hospitality"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">WhatsApp number</Label>
                <Input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 98XXXXXX12"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Category</Label>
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
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    placeholder="e.g. Goa"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="rounded-md bg-secondary/70 border border-border p-3 text-xs text-muted-foreground flex items-start gap-2">
                <Lock className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                <p>
                  Your contact details stay private until you unlock another
                  member&apos;s profile. ₹99 is a one-time fee, not a
                  subscription.
                </p>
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
                  <>Continue to payment · ₹99</>
                )}
              </Button>
              {from && (
                <p className="text-center font-mono text-[10px] text-muted-foreground">
                  From: {from}
                </p>
              )}
            </form>
          </>
        )}

        {stage === "payment" && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 text-primary">
                  <Smartphone className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-semibold tracking-tight">
                    Pay ₹99
                  </h2>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    Test mode · No real charge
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
                  <Building2 className="h-3.5 w-3.5" />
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
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  You&apos;ll be redirected to your bank to authorise.
                </p>
              </TabsContent>
            </Tabs>

            <Button
              onClick={handlePay}
              disabled={paymentSubmitting}
              size="lg"
              className="w-full mt-5"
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
            <p className="text-center font-mono text-[10px] text-muted-foreground mt-3">
              256-bit encryption · PCI-DSS
            </p>
          </div>
        )}

        {stage === "success" && (
          <div className="py-2 text-center">
            <div className="mx-auto h-14 w-14 rounded-md bg-primary/10 grid place-items-center">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight">
              You&apos;re on the board
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Welcome, {name.split(" ")[0] || "friend"}. Receipt and
              verification link sent to{" "}
              <span className="font-medium text-foreground">{phone}</span>.
            </p>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left text-xs">
              {[
                "Verify your phone on WhatsApp",
                "Complete your profile (5 min)",
                "Unlock & contact members",
              ].map((step, i) => (
                <li
                  key={step}
                  className="rounded-md border border-border bg-secondary/50 p-3"
                >
                  <div className="font-mono text-[10px] text-primary font-medium">
                    Step {i + 1}
                  </div>
                  <div className="mt-1 text-foreground">{step}</div>
                </li>
              ))}
            </ul>

            <Button size="lg" className="mt-6 w-full" onClick={onDone}>
              Start exploring the directory
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
