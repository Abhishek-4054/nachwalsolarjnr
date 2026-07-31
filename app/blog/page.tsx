import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CalendarDays, Clock } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { blogPosts } from "@/lib/data/blogs";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Solar Blog & Guides",
  description:
    "Guides on PM Surya Ghar Yojana, solar buying tips, common solar myths, net metering, maintenance and the real cost of going solar in Himachal Pradesh.",
  alternates: { canonical: `${siteConfig.url}/blog` },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Blog", url: `${siteConfig.url}/blog` },
        ])}
      />

      <Section className="bg-sun-glow bg-grid-lines pt-16 sm:pt-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Solar Blog</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-ink-900 dark:text-paper sm:text-5xl">
            Guides & Insights on Going Solar
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-muted dark:text-paper/70 sm:text-lg">
            Practical, plain-language articles to help you make confident
            decisions about rooftop solar.
          </p>
        </Reveal>
      </Section>

      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 0.05}>
              <Link href={`/blog/${post.slug}`} className="card-surface group block h-full overflow-hidden rounded-4xl">
                <div className="relative h-48 w-full overflow-hidden">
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
                  <h2 className="mt-2 text-lg font-semibold leading-snug text-ink-900 dark:text-paper">
                    {post.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm text-slate-muted dark:text-paper/60">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-slate-muted dark:text-paper/50">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {formatDate(post.date)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
