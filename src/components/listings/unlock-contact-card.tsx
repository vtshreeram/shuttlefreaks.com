"use client";

import * as React from "react";
import { Lock, MessageCircle, Phone, Mail, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRegistration } from "@/components/providers/registration-provider";
import { maskEmail, maskPhone } from "@/lib/utils";

interface UnlockContactCardProps {
  phone: string;
  whatsapp: string;
  email: string;
}

export function UnlockContactCard({
  phone,
  whatsapp,
  email,
}: UnlockContactCardProps) {
  const { openRegistration } = useRegistration();
  return (
    <Card className="overflow-hidden border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-emerald-50/60">
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="h-4 w-4 text-emerald-600" />
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Direct contact · Unlock once
          </p>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Pay a one-time ₹99 registration fee to view this member&apos;s full
          WhatsApp, phone, and email — and every other profile on the directory.
        </p>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3 rounded-lg bg-background border border-border px-3 py-2.5">
            <div className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="font-mono">{maskPhone(phone)}</span>
            </div>
            <Lock className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
          <div className="flex items-center justify-between gap-3 rounded-lg bg-background border border-border px-3 py-2.5">
            <div className="flex items-center gap-2 text-sm">
              <MessageCircle className="h-4 w-4 text-muted-foreground" />
              <span className="font-mono">{maskPhone(whatsapp)}</span>
            </div>
            <Lock className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
          <div className="flex items-center justify-between gap-3 rounded-lg bg-background border border-border px-3 py-2.5">
            <div className="flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="font-mono">{maskEmail(email)}</span>
            </div>
            <Lock className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
        </div>

        <Button
          variant="accent"
          size="lg"
          className="w-full mt-5"
          onClick={() => openRegistration({ from: "profile-detail" })}
        >
          <Lock className="h-4 w-4" />
          Unlock All Contacts — ₹99
        </Button>
        <p className="text-center text-[10px] text-muted-foreground mt-2">
          One-time fee · Lifetime access to the entire directory
        </p>
      </CardContent>
    </Card>
  );
}