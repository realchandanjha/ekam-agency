import type { Metadata } from "next";
import { LegalShell, LegalSection } from "@/components/shared/legal-shell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms governing your use of the ${SITE.name} website.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalShell title="Terms of Service" updated="June 2026">
      <p>
        These Terms of Service (&quot;Terms&quot;) govern your access to and use
        of the {SITE.name} website at {SITE.domain}. By using the site, you agree
        to these Terms.
      </p>

      <LegalSection heading="Use of the website">
        <p>
          You may use this website for lawful purposes only. You agree not to
          misuse the site, interfere with its operation, attempt unauthorized
          access, or use it in any way that could harm {SITE.name} or others.
        </p>
      </LegalSection>

      <LegalSection heading="Services and engagements">
        <p>
          Information on this site describes our services in general terms and
          does not constitute a binding offer. Any engagement is governed by a
          separate written agreement that defines scope, deliverables, fees, and
          timelines. Outcomes described on the site are illustrative and not
          guarantees of specific results.
        </p>
      </LegalSection>

      <LegalSection heading="Intellectual property">
        <p>
          All content on this site — including text, design, graphics, and logos
          — is owned by or licensed to {SITE.name} and is protected by applicable
          laws. You may not reproduce or distribute it without our written
          permission.
        </p>
      </LegalSection>

      <LegalSection heading="Third-party tools and links">
        <p>
          We reference and integrate with third-party platforms. We are not
          responsible for the content, policies, or practices of third-party
          services, and your use of them is subject to their own terms.
        </p>
      </LegalSection>

      <LegalSection heading="Disclaimers">
        <p>
          The website is provided &quot;as is&quot; and &quot;as available&quot;
          without warranties of any kind, whether express or implied, including
          fitness for a particular purpose and non-infringement, to the fullest
          extent permitted by law.
        </p>
      </LegalSection>

      <LegalSection heading="Limitation of liability">
        <p>
          To the maximum extent permitted by law, {SITE.name} will not be liable
          for any indirect, incidental, or consequential damages arising from your
          use of the website.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to these terms">
        <p>
          We may update these Terms from time to time. Continued use of the site
          after changes take effect constitutes acceptance of the revised Terms.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          Questions about these Terms? Email us at{" "}
          <a href={`mailto:${SITE.email}`} className="text-volt-soft hover:underline">
            {SITE.email}
          </a>
          .
        </p>
      </LegalSection>
    </LegalShell>
  );
}
