import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { SolarCalculatorWidget } from "@/components/solar-calculator-widget";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Solar Savings Calculator",
  description:
    "Estimate your recommended solar capacity, annual savings, government subsidy, and payback period instantly with our free solar calculator.",
  alternates: { canonical: `${siteConfig.url}/solar-calculator` },
};

export default function SolarCalculatorPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Solar Calculator", url: `${siteConfig.url}/solar-calculator` },
        ])}
      />

      <Section className="bg-sun-glow bg-grid-lines pt-16 sm:pt-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Solar Savings Calculator</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-ink-900 dark:text-paper sm:text-5xl">
            See Your Estimated Solar Savings Instantly
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-muted dark:text-paper/70 sm:text-lg">
            Enter your monthly electricity bill, state and roof type to get an
            instant estimate of the right system size for your home.
          </p>
        </Reveal>
      </Section>

      <Section>
        <SolarCalculatorWidget />
        <p className="mx-auto mt-10 max-w-2xl text-center text-xs text-slate-muted dark:text-paper/50">
          This calculator provides indicative estimates based on typical hill-
          region generation and average electricity rates. Actual system size,
          savings and subsidy amounts are confirmed after a free site survey
          and depend on current Government of India guidelines.
        </p>
      </Section>

      <Section className="bg-forest/[0.03] dark:bg-white/[0.02]">
        <SectionHeading eyebrow="How It Works" title="How We Calculate Your Estimate" align="center" />
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            {
              title: "Consumption Analysis",
              text: "Your monthly bill is converted into approximate units consumed using standard hill-region slab rates.",
            },
            {
              title: "Capacity Recommendation",
              text: "We recommend a system size that covers roughly 85-90% of your consumption for optimal payback.",
            },
            {
              title: "Subsidy & Savings",
              text: "Estimated subsidy and annual savings are calculated using current PM Surya Ghar Yojana slabs and average generation.",
            },
          ].map((item) => (
            <div key={item.title} className="card-surface rounded-3xl p-6">
              <h3 className="text-sm font-semibold text-ink-900 dark:text-paper">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-muted dark:text-paper/60">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
