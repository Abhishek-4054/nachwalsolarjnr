import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { QuoteForm } from "@/components/quote-form";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { buildCallLink, buildWhatsAppLink, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Nachwal Solar Agency in Joginder Nagar, Mandi for a free solar quotation. Call, WhatsApp, or visit our office on Sarkaghat Road.",
  alternates: { canonical: `${siteConfig.url}/contact` },
};

export default function ContactPage() {
  const whatsappHref = buildWhatsAppLink(
    "Hello Nachwal Solar Agency, I would like to get in touch regarding solar installation."
  );

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Contact", url: `${siteConfig.url}/contact` },
        ])}
      />

      <Section className="bg-sun-glow bg-grid-lines pt-16 sm:pt-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Contact Us</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-ink-900 dark:text-paper sm:text-5xl">
            Let&rsquo;s Talk About Your Solar Project
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-muted dark:text-paper/70 sm:text-lg">
            Reach out by phone, WhatsApp, or visit our office in Joginder
            Nagar. We typically respond within a few hours.
          </p>
        </Reveal>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-6 sm:grid-cols-3">
          <a
            href={buildCallLink()}
            className="card-surface flex flex-col items-center gap-3 rounded-3xl p-6 text-center transition-transform hover:-translate-y-1"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf/10 text-forest dark:text-leaf-400">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink-900 dark:text-paper">Call Us</p>
              <p className="mt-1 text-sm text-slate-muted dark:text-paper/60">{siteConfig.phone}</p>
            </div>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="card-surface flex flex-col items-center gap-3 rounded-3xl p-6 text-center transition-transform hover:-translate-y-1"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf/10 text-forest dark:text-leaf-400">
              <MessageCircle className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink-900 dark:text-paper">WhatsApp</p>
              <p className="mt-1 text-sm text-slate-muted dark:text-paper/60">Chat with us instantly</p>
            </div>
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="card-surface flex flex-col items-center gap-3 rounded-3xl p-6 text-center transition-transform hover:-translate-y-1"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf/10 text-forest dark:text-leaf-400">
              <Mail className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink-900 dark:text-paper">Email</p>
              <p className="mt-1 text-sm text-slate-muted dark:text-paper/60">{siteConfig.email}</p>
            </div>
          </a>
        </div>
      </Section>

      <Section id="quote" className="bg-forest/[0.03] dark:bg-white/[0.02]">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <div className="card-surface rounded-4xl p-7 sm:p-9">
              <SectionHeading eyebrow="Get Free Quote" title="Request a Callback" />
              <QuoteForm />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-6">
            <div className="card-surface rounded-4xl p-7">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-ink-900 dark:text-paper">
                <MapPin className="h-4 w-4 text-leaf" />
                Office Address
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-muted dark:text-paper/65">
                {siteConfig.address.full}
              </p>
            </div>
            <div className="card-surface rounded-4xl p-7">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-ink-900 dark:text-paper">
                <Clock className="h-4 w-4 text-leaf" />
                Office Hours
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-muted dark:text-paper/65">
                {siteConfig.officeHours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4">
                    <span>{h.day}</span>
                    <span className="meter font-medium text-ink-900 dark:text-paper">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card-surface overflow-hidden rounded-4xl">
              <iframe
                title="Nachwal Solar Agency location map"
                src={siteConfig.mapEmbedSrc}
                width="100%"
                height="240"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
