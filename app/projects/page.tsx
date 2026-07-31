import type { Metadata } from "next";
import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { projects } from "@/lib/data/misc";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore recent residential, commercial, industrial and agricultural solar installations completed by Nachwal Solar Agency across Mandi district, Himachal Pradesh.",
  alternates: { canonical: `${siteConfig.url}/projects` },
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Projects", url: `${siteConfig.url}/projects` },
        ])}
      />

      <Section className="bg-sun-glow bg-grid-lines pt-16 sm:pt-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Our Projects</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-ink-900 dark:text-paper sm:text-5xl">
            Solar Installations Across Mandi District
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-muted dark:text-paper/70 sm:text-lg">
            A snapshot of recent residential, commercial, industrial and
            agricultural solar projects completed by our team.
          </p>
        </Reveal>
      </Section>

      <Section>
        <SectionHeading eyebrow="Recent Work" title="Featured Installations" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={`${project.location}-${i}`} delay={(i % 3) * 0.05}>
              <div className="card-surface overflow-hidden rounded-4xl">
                <div className="relative h-48 w-full">
                  <Image
                    src={project.image}
                    alt={`${project.capacity} solar installation in ${project.location}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-ink-900 dark:text-paper">{project.location}</h3>
                    <span className="meter rounded-full bg-leaf/10 px-2.5 py-1 text-xs font-semibold text-forest dark:text-leaf-400">
                      {project.capacity}
                    </span>
                  </div>
                  <p className="mt-1 text-xs uppercase tracking-wider text-slate-muted dark:text-paper/50">
                    {project.customerType}
                  </p>
                  <p className="mt-3 text-sm font-medium text-leaf-600 dark:text-leaf-400">
                    Estimated Savings: {project.savings}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
