import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { ProductCard } from "@/components/product-card";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, productSchema } from "@/lib/schema";
import { products } from "@/lib/data/products";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Solar Products & Equipment",
  description:
    "Solar panels, hybrid and on/off-grid inverters, batteries, mounting structures, accessories and EV chargers from trusted brands like Waaree, Adani Solar and Tata Power Solar.",
  alternates: { canonical: `${siteConfig.url}/products` },
};

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Products", url: `${siteConfig.url}/products` },
        ])}
      />
      {products.slice(0, 6).map((product) => (
        <JsonLd key={product.slug} data={productSchema(product)} />
      ))}

      <Section className="bg-sun-glow bg-grid-lines pt-16 sm:pt-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Our Products</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-ink-900 dark:text-paper sm:text-5xl">
            Only Tested, Trusted Solar Equipment
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-muted dark:text-paper/70 sm:text-lg">
            Every component we install is chosen for reliability in hill
            weather — cold winters, monsoon humidity, and high UV summers.
          </p>
        </Reveal>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Product Catalogue"
          title="Panels, Inverters, Batteries & More"
          description="Tap Enquire Now on any product to get pricing and availability instantly on WhatsApp."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <Reveal key={product.slug} delay={(i % 3) * 0.05}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
