import type { Metadata } from "next";
import { ContactForm } from "./contact-form";
import {
  Building2,
  Mail,
  MessageCircle,
  Phone,
  Clock,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Shuttlefreaks team.",
};

export default function ContactPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] tracking-wide text-muted-foreground mb-3">
            CONTACT
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Talk to the team
          </h1>
          <p className="mt-3 text-muted-foreground text-lg leading-relaxed">
            Bug reports, partnerships, verification questions, or a hello —
            pick a channel and we&apos;ll get back fast.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_360px]">
          <Card>
            <CardContent className="p-6 sm:p-8">
              <h2 className="font-display font-semibold text-lg">
                Send a message
              </h2>
              <p className="text-sm text-muted-foreground mt-1 mb-6">
                We reply within one business day.
              </p>
              <ContactForm />
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card>
              <CardContent className="p-6 space-y-4">
                <ContactRow
                  icon={Mail}
                  label="Email"
                  value="hello@shuttlefreaks.com"
                  href="mailto:hello@shuttlefreaks.com"
                />
                <ContactRow
                  icon={MessageCircle}
                  label="WhatsApp"
                  value="+91 80 4567 8901"
                  href="https://wa.me/918045678901"
                />
                <ContactRow
                  icon={Phone}
                  label="Phone"
                  value="+91 80 4567 8901"
                  href="tel:+918045678901"
                />
                <ContactRow
                  icon={Building2}
                  label="Office"
                  value="Indiranagar, Bengaluru 560038"
                />
                <ContactRow
                  icon={Clock}
                  label="Hours"
                  value="Mon–Sat, 10am–7pm IST"
                />
              </CardContent>
            </Card>
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-5">
                <p className="font-mono text-[10px] tracking-wide text-primary">
                  URGENT VERIFICATION
                </p>
                <p className="mt-2 text-sm text-foreground/90 leading-relaxed">
                  Registered members can write to{" "}
                  <a
                    href="mailto:verify@shuttlefreaks.com"
                    className="font-semibold underline underline-offset-2"
                  >
                    verify@shuttlefreaks.com
                  </a>{" "}
                  with their registration ID.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const Inner = (
    <div className="flex items-start gap-3">
      <span className="grid h-9 w-9 place-items-center rounded-md border border-border bg-secondary text-foreground shrink-0">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[10px] text-muted-foreground">{label}</p>
        <p className="font-medium truncate text-sm mt-0.5">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a
      href={href}
      className="block hover:bg-secondary/50 -mx-2 px-2 py-1.5 rounded-md transition-colors"
    >
      {Inner}
    </a>
  ) : (
    Inner
  );
}
