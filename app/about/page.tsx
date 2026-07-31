import type { Metadata } from "next";
import Image from "next/image";
import { Award, Users, Target, Heart } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { Counter } from "@/components/counter";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Nachwal Solar Agency's journey since 2012, our mission, and the certified team delivering solar installations across Mandi district, Himachal Pradesh.",
  alternates: { canonical: `${siteConfig.url}/about` },
};

const values = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To make clean, reliable solar power accessible to every household and business in Himachal Pradesh's hill terrain.",
  },
  {
    icon: Heart,
    title: "Our Values",
    text: "Honest quotations, quality installation, and long-term support — the same principles that built Nachwal Enterprises since 2012.",
  },
  {
    icon: Users,
    title: "Our Team",
    text: "Certified solar engineers and technicians trained for hill-specific installation challenges: wind load, snow, and terrain.",
  },
  {
    icon: Award,
    title: "Our Track Record",
    text: `${siteConfig.stats.installations}+ installations and a ${siteConfig.stats.googleRating}/5 customer rating built over more than a decade of service.`,
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "About Us", url: `${siteConfig.url}/about` },
        ])}
      />

      <Section className="bg-sun-glow bg-grid-lines pt-16 sm:pt-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">About Nachwal Solar Agency</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-ink-900 dark:text-paper sm:text-5xl">
            Powering Himachal Homes Since {siteConfig.foundedYear}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-muted dark:text-paper/70 sm:text-lg">
            What began as {siteConfig.legacyName} in Joginder Nagar has grown
            into Mandi district&rsquo;s trusted rooftop solar EPC partner —
            still rooted in the same neighbourhood, near the Joginder Nagar
            railway station.
          </p>
        </Reveal>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-4xl shadow-panel-lg">
              <Image
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1200&auto=format&fit=crop"
                alt="Solar panel installation team at work"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Our Story</span>
            <h2 className="mt-4 text-3xl font-semibold text-ink-900 dark:text-paper">
              From Joginder Nagar to Mandi District
            </h2>
            <p className="mt-4 leading-relaxed text-slate-muted dark:text-paper/70">
              Nachwal Solar Agency traces its roots to {siteConfig.legacyName},
              established on Sarkaghat Road, Joginder Nagar in{" "}
              {siteConfig.foundedYear}. Jogindernagar has long been known as
              Himachal&rsquo;s &ldquo;Electric City&rdquo; for its historic
              hydroelectric power stations — a legacy of powering homes that
              we now carry forward with rooftop solar.
            </p>
            <p className="mt-4 leading-relaxed text-slate-muted dark:text-paper/70">
              Over the years we expanded from solar water heaters into
              full-scale rooftop solar EPC — residential, commercial,
              industrial and agricultural systems — while staying true to the
              same values: honest advice, fair pricing, and installations
              built to withstand real hill weather.
            </p>
            <p className="mt-4 leading-relaxed text-slate-muted dark:text-paper/70">
              Today, our team manages every stage in-house: site survey,
              system design, PM Surya Ghar Yojana subsidy filing,
              installation, net-metering coordination, and after-sales
              maintenance — so customers deal with one accountable partner
              from start to finish.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-forest/[0.03] dark:bg-white/[0.02]">
        <SectionHeading eyebrow="What Drives Us" title="Our Mission, Values & Team" align="center" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.05}>
              <div className="card-surface h-full rounded-3xl p-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf/10 text-forest dark:text-leaf-400">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-ink-900 dark:text-paper">{v.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-muted dark:text-paper/60">
                  {v.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-2 gap-6 rounded-4xl border border-forest/10 bg-forest/[0.03] p-8 dark:border-white/10 dark:bg-white/[0.03] sm:grid-cols-4 sm:p-10">
          {[
            { label: "Happy Customers", value: siteConfig.stats.happyCustomers, suffix: "+" },
            { label: "Installations", value: siteConfig.stats.installations, suffix: "+" },
            { label: "Years Experience", value: siteConfig.stats.yearsExperience, suffix: "+" },
            { label: "Total kW Installed", value: siteConfig.stats.totalKwInstalled, suffix: "+" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-3xl font-bold text-forest dark:text-leaf-400 sm:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-slate-muted dark:text-paper/60 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
