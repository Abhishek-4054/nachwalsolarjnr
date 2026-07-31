import Link from "next/link";
import { Sun, Phone, Mail, MapPin, Facebook } from "lucide-react";
import { siteConfig, NAV_LINKS } from "@/lib/site-config";

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

export function Footer() {
  return (
    <footer className="border-t border-forest/10 bg-ink-900 text-paper/80 dark:border-white/10">
      <div className="container-nx grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-leaf to-forest text-white">
              <Sun className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-bold text-paper">
              Nachwal Solar Agency
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/60">
            {siteConfig.description}
          </p>
          <a
            href={siteConfig.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-paper/70 transition-colors hover:border-leaf hover:text-leaf-400"
            aria-label="Facebook"
          >
            <Facebook className="h-4 w-4" />
          </a>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-paper">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-paper/60">
            {NAV_LINKS.slice(0, 7).map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-leaf-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-paper">
            More
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-paper/60">
            {NAV_LINKS.slice(7).map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-leaf-400">
                  {link.label}
                </Link>
              </li>
            ))}
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-leaf-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-paper">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-paper/60">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-leaf-400" />
              <span>{siteConfig.address.full}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-leaf-400" />
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-leaf-400">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-leaf-400" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-leaf-400">
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-nx flex flex-col items-center justify-between gap-3 py-6 text-xs text-paper/50 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-mono">
            Serving Joginder Nagar &amp; Mandi District since {siteConfig.foundedYear}
          </p>
        </div>
      </div>
    </footer>
  );
}
