"use client";

import * as React from "react";
import { Lock, MessageCircle, Phone, Mail } from "lucide-react";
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
    <Card className="overflow-hidden waybill pl-3">
      <CardContent className="p-5">
        <p className="font-mono text-[10px] tracking-wide text-muted-foreground">
          DIRECT CONTACT · UNLOCK ONCE
        </p>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          Pay a one-time ₹99 registration fee to view this member&apos;s full
          WhatsApp, phone, and email — and every other profile on the
          directory.
        </p>

        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between gap-3 rounded-md bg-secondary/60 border border-border px-3 py-2.5">
            <div className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="font-mono text-[13px]">{maskPhone(phone)}</span>
            </div>
            <Lock className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
          <div className="flex items-center justify-between gap-3 rounded-md bg-secondary/60 border border-border px-3 py-2.5">
            <div className="flex items-center gap-2 text-sm">
              <MessageCircle className="h-4 w-4 text-muted-foreground" />
              <span className="font-mono text-[13px]">
                {maskPhone(whatsapp)}
              </span>
            </div>
            <Lock className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
          <div className="flex items-center justify-between gap-3 rounded-md bg-secondary/60 border border-border px-3 py-2.5">
            <div className="flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="font-mono text-[13px]">{maskEmail(email)}</span>
            </div>
            <Lock className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
        </div>

        <Button
          size="lg"
          className="w-full mt-5"
          onClick={() => openRegistration({ from: "profile-detail" })}
        >
          <Lock className="h-4 w-4" />
          Unlock all contacts — ₹99
        </Button>
        <p className="text-center font-mono text-[10px] text-muted-foreground mt-2">
          One-time · Full directory access
        </p>
      </CardContent>
    </Card>
  );
}
