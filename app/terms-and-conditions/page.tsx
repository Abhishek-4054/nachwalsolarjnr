import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for using the ${siteConfig.name} website.`,
  alternates: { canonical: `${siteConfig.url}/terms-and-conditions` },
};

export default function TermsPage() {
  return (
    <Section className="pt-16 sm:pt-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-ink-900 dark:text-paper sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-sm text-slate-muted dark:text-paper/55">Last updated: January 2026</p>

        <div className="prose-nx mt-10 space-y-8">
          <div>
            <h2 className="text-lg font-semibold text-ink-900 dark:text-paper">1. Acceptance of Terms</h2>
            <p className="mt-2 leading-relaxed text-slate-muted dark:text-paper/70">
              By accessing and using this website, you agree to be bound by
              these Terms & Conditions. If you do not agree, please
              discontinue use of the website.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink-900 dark:text-paper">2. Informational Purpose</h2>
            <p className="mt-2 leading-relaxed text-slate-muted dark:text-paper/70">
              Content on this website, including service descriptions,
              product details, and the Solar Savings Calculator, is provided
              for general informational purposes only and does not constitute
              a binding quotation. Final pricing, system sizing, and subsidy
              amounts are confirmed only after a site visit and formal
              proposal.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink-900 dark:text-paper">3. Government Scheme Disclaimer</h2>
            <p className="mt-2 leading-relaxed text-slate-muted dark:text-paper/70">
              Information relating to the PM Surya Ghar Muft Bijli Yojana,
              including subsidy amounts and eligibility criteria, is based on
              publicly available government guidelines at the time of
              publishing and is subject to change. {siteConfig.name} is not a
              government body and does not guarantee subsidy approval or
              disbursal timelines.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink-900 dark:text-paper">4. No Warranty on Website Content</h2>
            <p className="mt-2 leading-relaxed text-slate-muted dark:text-paper/70">
              While we strive to keep information accurate and up to date, we
              make no warranties about the completeness or accuracy of
              content on this website. Product images are representative and
              may differ slightly from actual equipment supplied.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink-900 dark:text-paper">5. WhatsApp Communication</h2>
            <p className="mt-2 leading-relaxed text-slate-muted dark:text-paper/70">
              Quote requests and enquiries submitted through this website are
              routed through WhatsApp. By using these features, you consent
              to being contacted by {siteConfig.name} via WhatsApp or phone
              regarding your enquiry.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink-900 dark:text-paper">6. Intellectual Property</h2>
            <p className="mt-2 leading-relaxed text-slate-muted dark:text-paper/70">
              All content, branding, and design elements on this website are
              the property of {siteConfig.name} unless otherwise credited,
              and may not be reproduced without permission.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink-900 dark:text-paper">7. Governing Law</h2>
            <p className="mt-2 leading-relaxed text-slate-muted dark:text-paper/70">
              These Terms are governed by the laws of India, with courts in
              Mandi district, Himachal Pradesh having jurisdiction over any
              disputes.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink-900 dark:text-paper">8. Contact Us</h2>
            <p className="mt-2 leading-relaxed text-slate-muted dark:text-paper/70">
              For questions about these Terms, contact us at {siteConfig.email}{" "}
              or {siteConfig.phone}.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
