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
import { cn } from "@/lib/utils";

type Stage = "form" | "payment" | "success";

interface RegistrationModalProps {
  from?: string;
  onDone?: () => void;
}

export function RegistrationModal({ from, onDone }: RegistrationModalProps) {
  const [stage, setStage] = React.useState<Stage>("form");
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [category, setCategory] = React.useState<string>(
    CATEGORIES[0].slug,
  );
  const [city, setCity] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [paymentMethod, setPaymentMethod] = React.useState("upi");
  const [paymentSubmitting, setPaymentSubmitting] = React.useState(false);

  const valid = name.trim().length >= 2 && /^\+?\d{10,12}$/.test(phone.replace(/\s/g, "")) && city.trim().length >= 2;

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
    <div className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-800 text-white">
      <div className="p-6 sm:p-8">
        {stage === "form" && (
          <>
            <div className="flex items-center gap-3 mb-5">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-600/20 text-emerald-300 ring-1 ring-emerald-500/30">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-semibold tracking-tight">
                  Join the verified network
                </h2>
                <p className="text-xs text-indigo-200/80">
                  One-time ₹99 fee · Lifetime access · Direct contacts
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-indigo-100">
                  Full name
                </Label>
                <Input
                  id="name"
                  autoComplete="name"
                  placeholder="e.g. Anaya Hospitality"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-indigo-200/50 focus-visible:ring-emerald-400"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone" className="text-indigo-100">
                  WhatsApp number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 98XXXXXX12"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-indigo-200/50 focus-visible:ring-emerald-400"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-indigo-100">Category</Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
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
                  <Label htmlFor="city" className="text-indigo-100">
                    City
                  </Label>
                  <Input
                    id="city"
                    placeholder="e.g. Goa"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-indigo-200/50 focus-visible:ring-emerald-400"
                    required
                  />
                </div>
              </div>

              <div className="rounded-lg bg-white/5 border border-white/10 p-3 text-xs text-indigo-100/80 flex items-start gap-2">
                <Lock className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                <p>
                  Your contact details stay private until you choose to unlock
                  another member&apos;s profile. ₹99 is a one-time registration
                  fee, not a subscription.
                </p>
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
                  <>Continue to Payment · ₹99</>
                )}
              </Button>
              {from && (
                <p className="text-center text-[10px] text-indigo-200/50">
                  Triggered from: {from}
                </p>
              )}
            </form>
          </>
        )}

        {stage === "payment" && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/10">
                  <Smartphone className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">
                    Pay ₹99 via Razorpay
                  </h2>
                  <p className="text-xs text-indigo-200/80">
                    Test mode · No real money charged
                  </p>
                </div>
              </div>
              <div className="rounded-md bg-white/10 px-3 py-1.5 text-sm">
                ₹99.00
              </div>
            </div>

            <Tabs value={paymentMethod} onValueChange={setPaymentMethod}>
              <TabsList className="bg-white/10 text-indigo-100 grid grid-cols-3 w-full">
                <TabsTrigger value="upi" className="data-[state=active]:bg-white data-[state=active]:text-indigo-900">
                  <Smartphone className="h-3.5 w-3.5" />
                  UPI
                </TabsTrigger>
                <TabsTrigger value="card" className="data-[state=active]:bg-white data-[state=active]:text-indigo-900">
                  <CreditCard className="h-3.5 w-3.5" />
                  Card
                </TabsTrigger>
                <TabsTrigger value="netbanking" className="data-[state=active]:bg-white data-[state=active]:text-indigo-900">
                  <Building2 className="h-3.5 w-3.5" />
                  Net Banking
                </TabsTrigger>
              </TabsList>
              <TabsContent value="upi" className="space-y-3 pt-3">
                <Input
                  placeholder="yourname@upi"
                  className="bg-white/10 border-white/20 text-white placeholder:text-indigo-200/50"
                />
                <p className="text-xs text-indigo-200/70">
                  Open any UPI app · Approve the collect request · Done.
                </p>
              </TabsContent>
              <TabsContent value="card" className="space-y-3 pt-3">
                <Input
                  placeholder="1234 5678 9012 3456"
                  className="bg-white/10 border-white/20 text-white placeholder:text-indigo-200/50"
                />
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    placeholder="MM / YY"
                    className="bg-white/10 border-white/20 text-white placeholder:text-indigo-200/50"
                  />
                  <Input
                    placeholder="CVV"
                    className="bg-white/10 border-white/20 text-white placeholder:text-indigo-200/50"
                  />
                </div>
              </TabsContent>
              <TabsContent value="netbanking" className="space-y-3 pt-3">
                <Select>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Choose your bank" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sbi">State Bank of India</SelectItem>
                    <SelectItem value="hdfc">HDFC Bank</SelectItem>
                    <SelectItem value="icici">ICICI Bank</SelectItem>
                    <SelectItem value="axis">Axis Bank</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-indigo-200/70">
                  You&apos;ll be redirected to your bank to authorise the payment.
                </p>
              </TabsContent>
            </Tabs>

            <Button
              onClick={handlePay}
              disabled={paymentSubmitting}
              variant="accent"
              size="lg"
              className="w-full mt-5"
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
            <p className="text-center text-[10px] text-indigo-200/50 mt-3">
              🔒 256-bit encryption · PCI-DSS compliant
            </p>
          </div>
        )}

        {stage === "success" && (
          <div className={cn("py-2 text-center")}>
            <div className="mx-auto h-16 w-16 rounded-full bg-emerald-500/20 grid place-items-center ring-4 ring-emerald-500/30">
              <CheckCircle2 className="h-9 w-9 text-emerald-300" />
            </div>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight">
              You&apos;re in!
            </h2>
            <p className="mt-2 text-sm text-indigo-100/80">
              Welcome to Shuttlefreaks, {name.split(" ")[0] || "friend"}. We&apos;ve
              sent your receipt and verification link to WhatsApp{" "}
              <span className="font-medium text-white">{phone}</span>.
            </p>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left text-xs">
              {[
                "Verify your phone on WhatsApp",
                "Complete your profile (5 min)",
                "Unlock & contact members",
              ].map((step, i) => (
                <li
                  key={step}
                  className="rounded-lg border border-white/15 bg-white/5 p-3"
                >
                  <div className="text-[10px] uppercase tracking-wider text-emerald-300 font-semibold">
                    Step {i + 1}
                  </div>
                  <div className="mt-1 text-white">{step}</div>
                </li>
              ))}
            </ul>

            <Button
              variant="accent"
              size="lg"
              className="mt-6 w-full"
              onClick={onDone}
            >
              Start exploring the directory
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}