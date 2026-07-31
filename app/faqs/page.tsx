import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { FaqAccordion } from "@/components/faq-accordion";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { faqs } from "@/lib/data/faqs";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about solar installation, PM Surya Ghar Yojana subsidy, warranty, maintenance and net metering in Himachal Pradesh.",
  alternates: { canonical: `${siteConfig.url}/faqs` },
};

const categories = ["Solar", "Subsidy", "Installation", "Warranty", "Maintenance", "Net Metering"] as const;

export default function FaqsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "FAQs", url: `${siteConfig.url}/faqs` },
        ])}
      />
      <JsonLd data={faqSchema(faqs)} />

      <Section className="bg-sun-glow bg-grid-lines pt-16 sm:pt-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">FAQs</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-ink-900 dark:text-paper sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-muted dark:text-paper/70 sm:text-lg">
            {faqs.length} answers covering solar basics, government subsidy,
            installation, warranty, maintenance and net metering.
          </p>
        </Reveal>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl space-y-14">
          {categories.map((category) => {
            const items = faqs.filter((f) => f.category === category);
            if (!items.length) return null;
            return (
              <div key={category}>
                <h2 className="mb-5 text-xl font-semibold text-ink-900 dark:text-paper">
                  {category}
                </h2>
                <FaqAccordion items={items} />
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}
