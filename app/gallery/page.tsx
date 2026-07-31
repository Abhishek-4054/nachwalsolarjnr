import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { galleryImages } from "@/lib/data/misc";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse photos of solar panel installations, equipment and completed projects by Nachwal Solar Agency in Mandi district, Himachal Pradesh.",
  alternates: { canonical: `${siteConfig.url}/gallery` },
};

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Gallery", url: `${siteConfig.url}/gallery` },
        ])}
      />

      <Section className="bg-sun-glow bg-grid-lines pt-16 sm:pt-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Gallery</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-ink-900 dark:text-paper sm:text-5xl">
            A Look at Our Installations
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-muted dark:text-paper/70 sm:text-lg">
            Photos from residential, commercial and industrial solar projects
            across Mandi district.
          </p>
        </Reveal>
      </Section>

      <Section>
        <div className="columns-2 gap-4 sm:columns-3">
          {galleryImages.map((src, i) => (
            <Reveal key={src} delay={(i % 6) * 0.04} className="mb-4 break-inside-avoid">
              <div className="card-surface overflow-hidden rounded-3xl">
                <div className="relative aspect-square w-full">
                  <Image
                    src={src}
                    alt={`Nachwal Solar Agency installation gallery photo ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
