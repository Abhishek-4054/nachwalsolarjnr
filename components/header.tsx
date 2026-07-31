"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, Phone } from "lucide-react";
import { NAV_LINKS, siteConfig, buildCallLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const stored = localStorage.getItem("nx-theme");
    const isDark = stored === "dark";
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("nx-theme", next ? "dark" : "light");
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled ? "glass shadow-panel" : "bg-transparent"
      )}
    >
      <div className="container-nx flex h-20 items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-leaf to-forest text-white shadow-panel">
            <Sun className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold text-ink-900 dark:text-paper">
              Nachwal Solar
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-muted dark:text-paper/60">
              Agency &middot; Est. {siteConfig.foundedYear}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-medium text-ink-900/80 transition-colors hover:bg-leaf/10 hover:text-forest dark:text-paper/80 dark:hover:bg-white/10 dark:hover:text-leaf-400",
                pathname === link.href && "bg-leaf/10 text-forest dark:text-leaf-400"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            aria-label="Toggle dark mode"
            onClick={toggleTheme}
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-forest/15 text-forest transition-colors hover:bg-leaf/10 dark:border-white/15 dark:text-leaf-400 sm:flex"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <a
            href={buildCallLink()}
            className="hidden items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-sm font-semibold text-white shadow-panel transition-transform hover:-translate-y-0.5 sm:flex"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
          <button
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 text-forest dark:border-white/15 dark:text-leaf-400 xl:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="glass xl:hidden">
          <nav className="container-nx flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-xl px-4 py-3 text-sm font-medium text-ink-900/85 hover:bg-leaf/10 dark:text-paper/85",
                  pathname === link.href && "bg-leaf/10 text-forest dark:text-leaf-400"
                )}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={buildCallLink()}
              className="btn-primary mt-2 justify-center"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
