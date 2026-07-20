import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container max-w-3xl prose prose-slate prose-headings:font-semibold prose-headings:tracking-tight prose-h1:text-3xl prose-h2:text-xl prose-h2:mt-10">
        <p className="font-mono text-[11px] text-muted-foreground tracking-wide not-prose">
          Last updated · Jan 2026
        </p>
        <h1 className="font-display">Privacy Policy</h1>
        <p>
          Shuttlefreaks (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This
          Privacy Policy explains what information we collect, how we use it,
          and the rights you have over your data.
        </p>

        <h2>1. Information we collect</h2>
        <ul>
          <li>
            <strong>Account information:</strong> Name, WhatsApp number, email,
            category, city, and any profile details you add.
          </li>
          <li>
            <strong>Payment information:</strong> Processed via Razorpay. We do
            not store card or UPI PIN details on our servers.
          </li>
          <li>
            <strong>Usage data:</strong> Pages viewed, filters applied, time on
            site, device and browser metadata.
          </li>
        </ul>

        <h2>2. How we use your information</h2>
        <ul>
          <li>To verify your identity and issue the Verified badge.</li>
          <li>To display your profile to other registered members.</li>
          <li>
            To send transactional updates (receipts, verification status,
            platform notices).
          </li>
          <li>
            To improve search ranking, prevent abuse, and respond to support
            queries.
          </li>
        </ul>

        <h2>3. Sharing your information</h2>
        <p>
          We never sell your data. Your contact details are shared with other
          members only after you unlock their profile (and vice versa). We may
          share limited information with Razorpay (for payments) and verification
          vendors.
        </p>

        <h2>4. Cookies</h2>
        <p>
          We use essential cookies for sign-in sessions and analytics cookies
          (Google Analytics) to understand traffic patterns. You can disable
          analytics cookies via your browser.
        </p>

        <h2>5. Data retention</h2>
        <p>
          We retain your account data for as long as your account is active.
          You can request deletion at any time by emailing{" "}
          <a href="mailto:privacy@shuttlefreaks.com" className="text-primary underline underline-offset-2">
            privacy@shuttlefreaks.com
          </a>
          . Verification artefacts are retained for 7 years per Indian law.
        </p>

        <h2>6. Your rights</h2>
        <p>
          You have the right to access, correct, port, or delete your personal
          data, and to withdraw consent for marketing communications at any
          time.
        </p>

        <h2>7. Security</h2>
        <p>
          All traffic is encrypted over HTTPS. Payment processing is handled by
          Razorpay under PCI-DSS compliance. Internal access to member data is
          restricted to verified staff under NDA.
        </p>

        <h2>8. Grievance officer</h2>
        <p>
          As required by the IT Act, 2000 and the SPDI Rules, 2011, our
          grievance officer is:
          <br />
          <strong>Priya Sharma</strong>
          <br />
          Shuttlefreaks Technologies Pvt. Ltd., Indiranagar, Bengaluru 560038
          <br />
          <a href="mailto:grievance@shuttlefreaks.com" className="text-primary underline underline-offset-2">
            grievance@shuttlefreaks.com
          </a>
          <br />
          Response SLA: 15 days
        </p>
      </div>
    </section>
  );
}