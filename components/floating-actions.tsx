"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, Phone, FileText } from "lucide-react";
import { buildCallLink, buildWhatsAppLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappHref = buildWhatsAppLink(
    "Hello Nachwal Solar Agency, I would like to know more about your solar solutions."
  );

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <button
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-full bg-ink-900/90 text-white shadow-panel-lg backdrop-blur transition-all duration-300",
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        <ArrowUp className="h-4 w-4" />
      </button>

      <a
        href="/contact#quote"
        aria-label="Get a free quote"
        className="hidden h-12 items-center gap-2 rounded-full bg-volt px-5 text-sm font-semibold text-ink-900 shadow-panel-lg transition-transform hover:-translate-y-0.5 sm:flex"
      >
        <FileText className="h-4 w-4" />
        Get Free Quote
      </a>

      <a
        href={buildCallLink()}
        aria-label="Call now"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-forest text-white shadow-panel-lg transition-transform hover:-translate-y-0.5"
        style={{ height: "3.25rem", width: "3.25rem" }}
      >
        <Phone className="h-5 w-5" />
      </a>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex items-center justify-center rounded-full bg-[#25D366] text-white shadow-panel-lg transition-transform hover:-translate-y-0.5 animate-pulse-soft"
        style={{ height: "3.5rem", width: "3.5rem" }}
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
