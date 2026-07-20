import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container max-w-3xl prose prose-slate prose-headings:font-semibold prose-headings:tracking-tight prose-h1:text-3xl prose-h2:text-xl prose-h2:mt-10">
        <p className="font-mono text-[11px] text-muted-foreground tracking-wide not-prose">
          Last updated · Jan 2026
        </p>
        <h1 className="font-display">Terms of Service</h1>
        <p>
          Welcome to Shuttlefreaks.com (&ldquo;Shuttlefreaks&rdquo;, &ldquo;we&rdquo;,
          &ldquo;our&rdquo;). By accessing or using our website you agree to be
          bound by these Terms of Service. Please read them carefully.
        </p>

        <h2>1. Eligibility</h2>
        <p>
          You must be at least 18 years old and a resident of India to register
          on Shuttlefreaks. By registering, you confirm that the information
          you provide is accurate and belongs to you.
        </p>

        <h2>2. The ₹99 registration fee</h2>
        <p>
          Registration requires a one-time fee of ₹99 (inclusive of GST). This
          fee is non-refundable except in cases of duplicate transactions,
          verified at our discretion. The fee covers verification, listing,
          and lifetime access to direct contacts on the platform.
        </p>

        <h2>3. Member conduct</h2>
        <p>
          You agree not to misuse the platform, including but not limited to:
          scraping member data, sending unsolicited promotional messages,
          impersonating other members, or using the directory to facilitate
          fraud. Violations may result in suspension and forfeiture of the
          registration fee.
        </p>

        <h2>4. Verification</h2>
        <p>
          Shuttlefreaks may verify member identity via phone OTP, business
          documents, or third-party checks. The &ldquo;Verified Freak&rdquo; badge
          is granted at our sole discretion and may be revoked if information
          is found to be inaccurate.
        </p>

        <h2>5. Disclaimers</h2>
        <p>
          Shuttlefreaks is a directory service. We do not guarantee the
          quality, safety, or legality of services offered by members. Any
          engagement between members is solely between the parties involved.
        </p>

        <h2>6. Limitation of liability</h2>
        <p>
          To the maximum extent permitted by law, Shuttlefreaks shall not be
          liable for any indirect, incidental, or consequential damages arising
          out of or in connection with your use of the platform.
        </p>

        <h2>7. Governing law</h2>
        <p>
          These Terms shall be governed by and construed in accordance with
          the laws of India. Any disputes shall be subject to the exclusive
          jurisdiction of the courts of Bengaluru, Karnataka.
        </p>

        <h2>8. Contact</h2>
        <p>
          Questions about these Terms? Email{" "}
          <a href="mailto:legal@shuttlefreaks.com" className="text-primary underline underline-offset-2">
            legal@shuttlefreaks.com
          </a>
          .
        </p>
      </div>
    </section>
  );
}