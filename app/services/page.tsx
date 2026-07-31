import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { ServiceCard } from "@/components/service-card";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { services } from "@/lib/data/services";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Solar Services in Mandi District",
  description:
    "Residential, commercial and industrial solar installation, solar water pumps, street lights, net metering, maintenance, AMC and repair services from Nachwal Solar Agency.",
  alternates: { canonical: `${siteConfig.url}/services` },
};

export default function ServicesPage() {
  const installServices = services.filter((s) => s.category === "install");
  const careServices = services.filter((s) => s.category === "care");

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Services", url: `${siteConfig.url}/services` },
        ])}
      />

      <Section className="bg-sun-glow bg-grid-lines pt-16 sm:pt-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Our Services</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-ink-900 dark:text-paper sm:text-5xl">
            Solar Solutions for Every Roof and Requirement
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-muted dark:text-paper/70 sm:text-lg">
            From your first site survey to years of after-sales care, we
            handle every stage of your solar journey in-house.
          </p>
        </Reveal>
      </Section>

      <Section>
        <SectionHeading eyebrow="Installation Services" title="Design & Installation" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {installServices.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.05}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-forest/[0.03] dark:bg-white/[0.02]">
        <SectionHeading
          eyebrow="Ongoing Support"
          title="Maintenance & After-Sales Care"
          description="A solar system is a long-term investment. Our care services keep it generating at peak efficiency for its full 25-year lifespan."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {careServices.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.05}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
