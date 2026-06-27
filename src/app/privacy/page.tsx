import type { Metadata } from "next";
import { LegalShell, LegalSection } from "@/components/shared/legal-shell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, uses, and protects your information.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalShell title="Privacy Policy" updated="June 2026">
      <p>
        This Privacy Policy explains how {SITE.name} (&quot;we&quot;,
        &quot;us&quot;) collects, uses, and safeguards information when you visit{" "}
        {SITE.domain} or contact us. By using our website, you agree to the
        practices described here.
      </p>

      <LegalSection heading="Information we collect">
        <p>
          We collect information you provide directly — such as your name,
          company, email, phone number, country, and details about your business
          that you share through our contact form. We also collect limited
          technical data automatically, such as device and usage information and
          cookies, to operate and improve the site.
        </p>
      </LegalSection>

      <LegalSection heading="How we use information">
        <p>
          We use your information to respond to inquiries, schedule and conduct
          strategy calls, provide and improve our services, send relevant
          communications you&apos;ve requested, and meet legal obligations. We do
          not sell your personal information.
        </p>
      </LegalSection>

      <LegalSection heading="Cookies">
        <p>
          We use cookies and similar technologies to remember preferences and
          understand how the site is used. You can control cookies through your
          browser settings and our on-site consent banner. Disabling cookies may
          affect some functionality.
        </p>
      </LegalSection>

      <LegalSection heading="Sharing and third parties">
        <p>
          We may share information with trusted service providers who help us
          operate our business (for example, scheduling, CRM, analytics, and
          messaging platforms), under appropriate confidentiality and data-
          protection terms. We may also disclose information where required by
          law.
        </p>
      </LegalSection>

      <LegalSection heading="Data retention and security">
        <p>
          We retain personal information only as long as necessary for the
          purposes described here, and we apply reasonable technical and
          organizational measures to protect it. No method of transmission or
          storage is completely secure.
        </p>
      </LegalSection>

      <LegalSection heading="Your rights">
        <p>
          Depending on your location, you may have rights to access, correct,
          delete, or restrict the use of your personal information, and to
          withdraw consent. To exercise these rights, contact us at{" "}
          <a href={`mailto:${SITE.email}`} className="text-volt-soft hover:underline">
            {SITE.email}
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="International users">
        <p>
          We serve clients in the United States, Canada, the United Kingdom, and
          Australia. Your information may be processed in countries other than
          your own. We aim to handle data in line with applicable regulations,
          including GDPR and CASL where relevant.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          Questions about this policy? Email us at{" "}
          <a href={`mailto:${SITE.email}`} className="text-volt-soft hover:underline">
            {SITE.email}
          </a>
          .
        </p>
      </LegalSection>
    </LegalShell>
  );
}
