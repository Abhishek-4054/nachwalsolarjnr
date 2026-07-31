import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, ArrowLeft, MessageCircle } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { blogPosts } from "@/lib/data/blogs";
import { buildWhatsAppLink, siteConfig } from "@/lib/site-config";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${siteConfig.url}/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      images: [{ url: post.image }],
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const whatsappHref = buildWhatsAppLink(
    `Hello Nachwal Solar Agency, I read your article "${post.title}" and would like to know more.`
  );

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Blog", url: `${siteConfig.url}/blog` },
          { name: post.title, url: `${siteConfig.url}/blog/${post.slug}` },
        ])}
      />

      <Section className="pt-14 sm:pt-20">
        <Reveal className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline dark:text-leaf-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>

          <span className="eyebrow mt-6">{post.category}</span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink-900 dark:text-paper sm:text-4xl">
            {post.title}
          </h1>
          <div className="mt-4 flex items-center gap-4 text-xs text-slate-muted dark:text-paper/55">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
          </div>

          <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-4xl shadow-panel-lg">
            <Image src={post.image} alt={post.title} fill sizes="100vw" className="object-cover" priority />
          </div>

          <div className="mt-10 space-y-8">
            {post.content.map((block) => (
              <div key={block.heading}>
                <h2 className="text-xl font-semibold text-ink-900 dark:text-paper">{block.heading}</h2>
                <p className="mt-3 leading-relaxed text-slate-muted dark:text-paper/70">{block.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-4xl bg-gradient-to-br from-leaf to-forest p-8 text-center text-white">
            <h3 className="text-xl font-semibold">Have questions about this topic?</h3>
            <p className="mt-2 text-sm text-white/80">
              Our team can walk you through the details specific to your home.
            </p>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-volt mt-5">
              <MessageCircle className="h-4 w-4" />
              Ask Us on WhatsApp
            </a>
          </div>
        </Reveal>
      </Section>

      <Section className="bg-forest/[0.03] dark:bg-white/[0.02]">
        <div className="mx-auto max-w-3xl">
          <h3 className="mb-6 text-lg font-semibold text-ink-900 dark:text-paper">More Articles</h3>
          <div className="grid gap-5 sm:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/blog/${r.slug}`} className="card-surface block overflow-hidden rounded-3xl">
                <div className="relative h-32 w-full">
                  <Image src={r.image} alt={r.title} fill sizes="33vw" className="object-cover" />
                </div>
                <div className="p-4">
                  <p className="text-sm font-semibold leading-snug text-ink-900 dark:text-paper">{r.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
