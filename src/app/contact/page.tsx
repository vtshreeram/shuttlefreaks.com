import type { Metadata } from "next";
import { ContactForm } from "./contact-form";
import {
  Building2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Clock,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Shuttlefreaks team.",
};

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container">
        <div className="max-w-2xl">
          <Badge variant="outline" className="mb-3">
            <MessageCircle className="h-3 w-3" />
            Contact us
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            We&apos;d love to hear from you.
          </h1>
          <p className="mt-3 text-muted-foreground text-lg">
            Bug reports, partnership ideas, verification questions, or just a
            hello — pick a channel below and we&apos;ll get back fast.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_400px]">
          <Card>
            <CardContent className="p-6 sm:p-8">
              <h2 className="font-semibold text-lg">Send a message</h2>
              <p className="text-sm text-muted-foreground mt-1 mb-6">
                We reply within one business day.
              </p>
              <ContactForm />
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card>
              <CardContent className="p-6 space-y-5">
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
            <Card className="bg-emerald-50 border-emerald-200">
              <CardContent className="p-6">
                <p className="text-xs uppercase tracking-wider font-semibold text-emerald-800">
                  For urgent verification
                </p>
                <p className="mt-2 text-sm text-emerald-900">
                  Registered members can write to{" "}
                  <a href="mailto:verify@shuttlefreaks.com" className="font-semibold underline">
                    verify@shuttlefreaks.com
                  </a>{" "}
                  with their registration ID for fastest support.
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
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-secondary text-foreground shrink-0">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground uppercase tracking-wider">
          {label}
        </p>
        <p className="font-medium truncate">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block hover:bg-secondary/40 -mx-2 px-2 py-1 rounded-md transition-colors">
      {Inner}
    </a>
  ) : (
    Inner
  );
}