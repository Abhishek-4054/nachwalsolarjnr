import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}, explaining how we handle information shared through our website.`,
  alternates: { canonical: `${siteConfig.url}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <Section className="pt-16 sm:pt-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-ink-900 dark:text-paper sm:text-4xl">Privacy Policy</h1>
        <p className="mt-2 text-sm text-slate-muted dark:text-paper/55">Last updated: January 2026</p>

        <div className="prose-nx mt-10 space-y-8">
          <div>
            <h2 className="text-lg font-semibold text-ink-900 dark:text-paper">1. Overview</h2>
            <p className="mt-2 leading-relaxed text-slate-muted dark:text-paper/70">
              {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) operates this
              website to showcase our solar products and services and to help
              visitors request quotations. This Privacy Policy explains how
              information you choose to share with us is used.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink-900 dark:text-paper">2. Information We Collect</h2>
            <p className="mt-2 leading-relaxed text-slate-muted dark:text-paper/70">
              This website does not use a database, account system, or
              server-side storage. Any information you enter into our
              &ldquo;Get Free Quote&rdquo; form — such as your name, phone
              number, city, electricity bill amount, roof type, and
              requirement — is used only to prefill a WhatsApp message that
              opens in your own WhatsApp application. We do not store, log,
              or transmit this information to any server operated by us.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink-900 dark:text-paper">3. How Information Is Used</h2>
            <p className="mt-2 leading-relaxed text-slate-muted dark:text-paper/70">
              Once you submit the quote form or tap a &ldquo;WhatsApp Now&rdquo;
              or &ldquo;Enquire Now&rdquo; button, your message is sent
              directly through WhatsApp&rsquo;s own platform to our business
              number. Any conversation that follows is subject to WhatsApp&rsquo;s
              own privacy policy and terms of service.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink-900 dark:text-paper">4. Cookies & Analytics</h2>
            <p className="mt-2 leading-relaxed text-slate-muted dark:text-paper/70">
              This website may use standard, privacy-respecting analytics
              tools to understand overall visitor traffic and improve site
              performance. No personally identifiable information is
              collected through these tools.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink-900 dark:text-paper">5. Third-Party Links</h2>
            <p className="mt-2 leading-relaxed text-slate-muted dark:text-paper/70">
              Our website may link to third-party platforms such as WhatsApp,
              Facebook, and Google Maps. We are not responsible for the
              privacy practices of these external platforms.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink-900 dark:text-paper">6. Contact Us</h2>
            <p className="mt-2 leading-relaxed text-slate-muted dark:text-paper/70">
              For any questions about this Privacy Policy, please contact us
              at {siteConfig.email} or {siteConfig.phone}.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
