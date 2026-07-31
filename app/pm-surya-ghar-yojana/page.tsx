import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  FileText,
  Wallet,
  Home,
  ClipboardList,
  ArrowRight,
  MessageCircle,
  AlertTriangle,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { buildWhatsAppLink, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "PM Surya Ghar Yojana - Subsidy, Eligibility & Apply Process",
  description:
    "Complete guide to the PM Surya Ghar Muft Bijli Yojana: subsidy slabs, eligibility criteria, required documents and how Nachwal Solar Agency helps you apply in Mandi district.",
  alternates: { canonical: `${siteConfig.url}/pm-surya-ghar-yojana` },
};

const benefits = [
  "Direct capital subsidy credited to your bank account",
  "Significantly reduced, and potentially near-zero, monthly electricity bills",
  "Surplus power export through net metering for additional bill credits",
  "Long-term protection from rising grid electricity tariffs",
  "Increases property value with a modern, permanent solar asset",
];

const eligibility = [
  "You are a residential electricity consumer with an active connection",
  "Your rooftop has adequate shadow-free area for the proposed system size",
  "You have not already availed subsidy for solar on the same connection",
  "You possess valid identity and address proof linked to the connection",
];

const documents = [
  "Latest electricity bill or consumer account number",
  "Aadhaar card or other government-issued identity proof",
  "Proof of roof ownership or residence at the property",
  "Bank passbook copy for direct subsidy transfer",
  "Passport-size photograph of the applicant",
];

const steps = [
  {
    title: "Register on the National Portal",
    text: "We register your consumer details on the PM Surya Ghar Yojana national portal on your behalf.",
  },
  {
    title: "Free Site Survey",
    text: "Our engineer visits your property to assess roof area, shading, and structural suitability.",
  },
  {
    title: "System Design & Quotation",
    text: "You receive a detailed system design, itemised quotation, and applicable subsidy estimate.",
  },
  {
    title: "Installation",
    text: "Certified technicians complete mounting, wiring, and safety checks, typically within a few days.",
  },
  {
    title: "Net Meter & Inspection",
    text: "We coordinate with HPSEBL for net meter installation and the required technical inspection.",
  },
  {
    title: "Subsidy Disbursal",
    text: "Once commissioning is confirmed on the portal, your subsidy is processed to your bank account.",
  },
];

export default function PMSuryaGharPage() {
  const whatsappHref = buildWhatsAppLink(
    "Hello Nachwal Solar Agency, I would like to apply for PM Surya Ghar Yojana through your team. Please share the eligibility and process details."
  );

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "PM Surya Ghar Yojana", url: `${siteConfig.url}/pm-surya-ghar-yojana` },
        ])}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-forest via-forest-700 to-forest-800 py-20 text-white sm:py-28">
        <div className="absolute inset-0 bg-sun-glow opacity-40" />
        <div className="container-nx relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-volt/30 bg-volt/15 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.18em] text-volt-300">
              Government of India Scheme
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
              PM Surya Ghar Muft Bijli Yojana
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
              A national rooftop solar scheme designed to help households
              generate their own electricity and dramatically cut their power
              bills — with direct government subsidy support.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/solar-calculator" className="btn-volt">
                Check Eligibility
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary !border-white/25 !bg-white/10 !text-white hover:!border-white"
              >
                <MessageCircle className="h-4 w-4" />
                Apply Through Us
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHAT IS IT */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow">What is PM Surya Ghar Yojana</span>
            <h2 className="mt-4 text-3xl font-semibold text-ink-900 dark:text-paper">
              Government-Backed Rooftop Solar for Every Home
            </h2>
            <p className="mt-4 leading-relaxed text-slate-muted dark:text-paper/70">
              Launched by the Government of India, the PM Surya Ghar Muft
              Bijli Yojana aims to enable one crore households nationwide to
              install rooftop solar systems, with the ambition of providing
              up to 300 units of free electricity per month to eligible
              families through self-generated solar power.
            </p>
            <p className="mt-4 leading-relaxed text-slate-muted dark:text-paper/70">
              The scheme offers a direct capital subsidy that reduces your
              upfront investment, alongside access to collateral-free solar
              loans through participating banks in many cases.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card-surface rounded-4xl p-8">
              <h3 className="flex items-center gap-2 font-semibold text-ink-900 dark:text-paper">
                <Wallet className="h-5 w-5 text-leaf" />
                Key Benefits
              </h3>
              <ul className="mt-5 space-y-3">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-ink-900/80 dark:text-paper/75">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ELIGIBILITY + DOCUMENTS */}
      <Section className="bg-forest/[0.03] dark:bg-white/[0.02]">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card-surface h-full rounded-4xl p-8">
              <h3 className="flex items-center gap-2 font-semibold text-ink-900 dark:text-paper">
                <Home className="h-5 w-5 text-leaf" />
                Eligibility
              </h3>
              <ul className="mt-5 space-y-3">
                {eligibility.map((e) => (
                  <li key={e} className="flex items-start gap-3 text-sm text-ink-900/80 dark:text-paper/75">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card-surface h-full rounded-4xl p-8">
              <h3 className="flex items-center gap-2 font-semibold text-ink-900 dark:text-paper">
                <FileText className="h-5 w-5 text-leaf" />
                Required Documents
              </h3>
              <ul className="mt-5 space-y-3">
                {documents.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-sm text-ink-900/80 dark:text-paper/75">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* APPLY PROCESS */}
      <Section>
        <SectionHeading
          eyebrow="Apply Process"
          title="From Application to Subsidy — We Handle Every Step"
          align="center"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.05}>
              <div className="card-surface relative h-full rounded-3xl p-6">
                <span className="meter absolute -top-3 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-leaf text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-sm font-semibold text-ink-900 dark:text-paper">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-muted dark:text-paper/60">
                  {step.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* DISCLAIMER + CTA */}
      <Section className="bg-forest/[0.03] dark:bg-white/[0.02]">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-start gap-3 rounded-2xl border border-volt/30 bg-volt/10 p-5 text-sm text-ink-900/80 dark:text-paper/75">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-volt-600" />
            <p>
              Subsidy amounts, eligibility criteria and scheme guidelines are
              determined by the Government of India and may be revised from
              time to time. Figures on this page are indicative — our team
              confirms the latest applicable rules at the time of your
              application.
            </p>
          </div>

          <div className="mt-10 flex flex-col items-center gap-4 text-center">
            <ClipboardList className="h-8 w-8 text-leaf" />
            <h3 className="text-2xl font-semibold text-ink-900 dark:text-paper">
              Ready to check your eligibility?
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/solar-calculator" className="btn-primary">
                Check Eligibility
              </Link>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <MessageCircle className="h-4 w-4" />
                Apply Through Us
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
