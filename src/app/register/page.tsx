import type { Metadata } from "next";
import { RegistrationPageClient } from "./registration-client";

export const metadata: Metadata = {
  title: "Register",
  description:
    "Join the Shuttlefreaks directory for a one-time ₹99 fee. Unlock direct contacts across hotels, creators, DMCs and hospitality pros.",
};

export default function RegisterPage() {
  return <RegistrationPageClient />;
}