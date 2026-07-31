import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  MessageCircle,
  Phone,
  CheckCircle2,
  FileCheck2,
  Wallet,
  ClipboardCheck,
  Sun,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { Counter } from "@/components/counter";
import { PowerFlow } from "@/components/power-flow";
import { ServiceCard } from "@/components/service-card";
import { ProductCard } from "@/components/product-card";
import { TestimonialSlider } from "@/components/testimonial-slider";
import { FaqAccordion } from "@/components/faq-accordion";
import { buildCallLink, buildWhatsAppLink, siteConfig } from "@/lib/site-config";
import { services } from "@/lib/data/services";
import { products } from "@/lib/data/products";
import { reviews, projects, brands, whyChooseUs } from "@/lib/data/misc";
import { faqs } from "@/lib/data/faqs";
import { blogPosts } from "@/lib/data/blogs";
import { DynamicIcon } from "@/lib/icon-map";

export default function HomePage() {
  const whatsappHref = buildWhatsAppLink(
    "Hello Nachwal Solar Agency, I would like a free quotation for a rooftop solar system."
  );
  const homeFaqs = faqs.slice(0, 6);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-sun-glow bg-grid-lines pt-14 sm:pt-20">
        <div className="container-nx grid items-center gap-12 pb-16 sm:pb-24 lg:grid-cols-2 lg:gap-8">
          <Reveal>
            <span className="eyebrow">
              <Sun className="h-3.5 w-3.5" />
              Himachal&rsquo;s Trusted Solar Partner Since {siteConfig.foundedYear}
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-ink-900 dark:text-paper sm:text-5xl lg:text-[3.4rem]">
              Turn Sunlight Into Savings for Your{" "}
              <span className="bg-gradient-to-r from-leaf to-forest bg-clip-text text-transparent">
                Himachal Home
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-muted dark:text-paper/70 sm:text-lg">
              Nachwal Solar Agency designs, installs and maintains rooftop solar
              systems across Mandi district — with full PM Surya Ghar Yojana
              subsidy support handled for you, start to finish.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact#quote" className="btn-primary">
                Get Free Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <MessageCircle className="h-4 w-4" />
                WhatsApp Now
              </a>
              <a href={buildCallLink()} className="btn-secondary">
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-slate-muted dark:text-paper/60">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-leaf" />
                {siteConfig.stats.googleRating}/5 Rated &middot; {siteConfig.stats.googleReviews}+ Reviews
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-leaf" />
                {siteConfig.stats.yearsExperience}+ Years Experience
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="relative">
            <div className="relative aspect-square w-full max-w-lg justify-self-center rounded-4xl border border-forest/10 bg-white/60 p-4 shadow-panel-lg backdrop-blur dark:border-white/10 dark:bg-white/5 sm:p-8">
              <PowerFlow />
            </div>
          </Reveal>
        </div>
      </section>

      {/* LIVE STATS */}
      <Section className="py-12 sm:py-14">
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

      {/* PM SURYA GHAR YOJANA */}
      <Section className="bg-forest text-white">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-volt/30 bg-volt/15 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.18em] text-volt-300">
              Government Scheme
            </span>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              PM Surya Ghar Muft Bijli Yojana
            </h2>
            <p className="mt-4 leading-relaxed text-white/75">
              Get direct government subsidy on your rooftop solar system and work
              toward significantly lower — even zero — monthly electricity bills.
              We manage your entire application, from eligibility check to
              subsidy disbursal.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/pm-surya-ghar-yojana" className="btn-volt">
                Check Eligibility
              </Link>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-secondary !border-white/25 !bg-white/10 !text-white hover:!border-white">
                Apply Through Us
              </a>
            </div>
            <p className="mt-5 text-xs text-white/50">
              Subsidy amounts and eligibility are subject to the latest Government
              of India guidelines and may change without notice.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: <Wallet className="h-5 w-5" />, title: "Direct Subsidy", text: "Capital subsidy credited straight to your bank account." },
              { icon: <FileCheck2 className="h-5 w-5" />, title: "We File It For You", text: "Complete documentation and portal application handled." },
              { icon: <ClipboardCheck className="h-5 w-5" />, title: "Net Meter Coordination", text: "We liaise with HPSEBL for meter approval." },
              { icon: <Sun className="h-5 w-5" />, title: "Lower Bills, Faster", text: "Start saving from the very first billing cycle." },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/15 bg-white/5 p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-volt/20 text-volt-300">
                  {item.icon}
                </span>
                <h3 className="mt-4 text-sm font-semibold">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/65">{item.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* WHY CHOOSE US */}
      <Section>
        <SectionHeading
          eyebrow="Why Nachwal Solar"
          title="Built on Trust, Backed by Experience"
          description="From certified engineering to after-sales service, every part of your solar journey is handled in-house by our Mandi-based team."
          align="center"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <div className="card-surface h-full rounded-3xl p-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf/10 text-forest dark:text-leaf-400">
                  <DynamicIcon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-ink-900 dark:text-paper">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-muted dark:text-paper/60">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* SERVICES TEASER */}
      <Section className="bg-forest/[0.03] dark:bg-white/[0.02]">
        <SectionHeading
          eyebrow="Our Services"
          title="Solar Solutions for Every Roof"
          description="Residential, commercial, industrial and agricultural — we design, install and maintain solar systems suited to your load and site."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.05}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/services" className="btn-secondary">
            View All Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      {/* PRODUCTS TEASER */}
      <Section>
        <SectionHeading
          eyebrow="Our Products"
          title="Only Tested, Trusted Solar Equipment"
          description="Panels, inverters, batteries and accessories from India's leading solar brands."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 3).map((product, i) => (
            <Reveal key={product.slug} delay={i * 0.05}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/products" className="btn-secondary">
            Browse All Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      {/* BRANDS */}
      <Section className="bg-forest/[0.03] dark:bg-white/[0.02]">
        <SectionHeading eyebrow="Our Brand Partners" title="Trusted Manufacturer Network" align="center" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {brands.map((brand) => (
            <div
              key={brand}
              className="card-surface flex h-20 items-center justify-center rounded-2xl px-4 text-center text-sm font-semibold text-ink-900/80 dark:text-paper/80"
            >
              {brand}
            </div>
          ))}
        </div>
      </Section>

      {/* RECENT INSTALLATIONS */}
      <Section>
        <SectionHeading
          eyebrow="Recent Work"
          title="Recent Installations Across Mandi District"
          description="A look at some of our latest residential, commercial and industrial solar projects."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 6).map((project, i) => (
            <Reveal key={`${project.location}-${i}`} delay={i * 0.05}>
              <div className="card-surface overflow-hidden rounded-4xl">
                <div className="relative h-44 w-full">
                  <Image
                    src={project.image}
                    alt={`${project.capacity} solar installation in ${project.location}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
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
                    Savings: {project.savings}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/projects" className="btn-secondary">
            View All Projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      {/* REVIEWS */}
      <Section className="bg-forest/[0.03] dark:bg-white/[0.02]">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="What Our Customers Say"
          align="center"
        />
        <TestimonialSlider reviews={reviews} />
      </Section>

      {/* FAQ TEASER */}
      <Section>
        <SectionHeading eyebrow="FAQs" title="Common Questions About Going Solar" />
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-sm leading-relaxed text-slate-muted dark:text-paper/65">
              From subsidy eligibility to system warranty, here are answers to
              the questions we hear most from homeowners across Mandi district.
            </p>
            <Link href="/faqs" className="btn-secondary mt-6">
              View All FAQs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <FaqAccordion items={homeFaqs} />
        </div>
      </Section>

      {/* BLOG TEASER */}
      <Section className="bg-forest/[0.03] dark:bg-white/[0.02]">
        <SectionHeading eyebrow="From the Blog" title="Solar Guides & Insights" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.slice(0, 3).map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.05}>
              <Link href={`/blog/${post.slug}`} className="card-surface group block overflow-hidden rounded-4xl">
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="font-mono text-xs uppercase tracking-wider text-leaf-600 dark:text-leaf-400">
                    {post.category}
                  </span>
                  <h3 className="mt-2 text-base font-semibold leading-snug text-ink-900 dark:text-paper">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-muted dark:text-paper/60">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/blog" className="btn-secondary">
            Read All Articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      {/* FINAL CTA */}
      <Section>
        <div className="card-surface relative overflow-hidden rounded-4xl bg-gradient-to-br from-leaf to-forest p-10 text-center text-white sm:p-16">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Ready to Start Saving on Electricity?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Get a free, no-obligation site assessment and quotation from Mandi
            district&rsquo;s trusted solar installer.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/contact#quote" className="btn-volt">
              Get Free Quote
            </Link>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-secondary !border-white/25 !bg-white/10 !text-white hover:!border-white">
              <MessageCircle className="h-4 w-4" />
              WhatsApp Now
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
