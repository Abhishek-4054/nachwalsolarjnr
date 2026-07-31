import type { Metadata } from "next";
import { Star } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { TestimonialSlider } from "@/components/testimonial-slider";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { reviews } from "@/lib/data/misc";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description:
    "Read what customers across Mandi district say about Nachwal Solar Agency's rooftop solar installation, service and support.",
  alternates: { canonical: `${siteConfig.url}/reviews` },
};

export default function ReviewsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Reviews", url: `${siteConfig.url}/reviews` },
        ])}
      />

      <Section className="bg-sun-glow bg-grid-lines pt-16 sm:pt-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Customer Reviews</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-ink-900 dark:text-paper sm:text-5xl">
            Trusted by Homeowners Across Mandi District
          </h1>
          <div className="mt-5 flex items-center justify-center gap-2">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-volt text-volt" />
              ))}
            </div>
            <span className="font-mono text-sm font-semibold text-ink-900 dark:text-paper">
              {siteConfig.stats.googleRating}/5
            </span>
            <span className="text-sm text-slate-muted dark:text-paper/60">
              ({siteConfig.stats.googleReviews}+ reviews)
            </span>
          </div>
        </Reveal>
      </Section>

      <Section>
        <TestimonialSlider reviews={reviews} />
      </Section>

      <Section className="bg-forest/[0.03] dark:bg-white/[0.02]">
        <SectionHeading eyebrow="All Reviews" title="More From Our Customers" align="center" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <Reveal key={review.name} delay={(i % 3) * 0.05}>
              <div className="card-surface h-full rounded-3xl p-6">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className={`h-4 w-4 ${j < review.rating ? "fill-volt text-volt" : "text-slate-muted/30"}`}
                    />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-900/80 dark:text-paper/75">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-ink-900 dark:text-paper">{review.name}</p>
                    <p className="text-xs text-slate-muted dark:text-paper/55">{review.location}</p>
                  </div>
                  <span className="rounded-full bg-leaf/10 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-forest dark:text-leaf-400">
                    {review.systemSize}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
