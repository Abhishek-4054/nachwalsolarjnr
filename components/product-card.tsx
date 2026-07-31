import Image from "next/image";
import { Check, MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/site-config";
import type { Product } from "@/lib/data/products";

export function ProductCard({ product }: { product: Product }) {
  const whatsappHref = buildWhatsAppLink(
    `Hello Nachwal Solar Agency, I would like to enquire about ${product.name}.`
  );

  return (
    <div className="card-surface flex h-full flex-col overflow-hidden rounded-4xl">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-ink-900/80 px-3 py-1 text-xs font-mono uppercase tracking-wider text-white backdrop-blur">
          {product.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-ink-900 dark:text-paper">{product.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-muted dark:text-paper/65">
          {product.description}
        </p>
        <ul className="mt-4 space-y-2">
          {product.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm text-ink-900/80 dark:text-paper/75">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
              {feature}
            </li>
          ))}
        </ul>
        <p className="mt-4 font-mono text-xs uppercase tracking-wider text-forest dark:text-leaf-400">
          {product.warranty}
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-6 w-full"
        >
          <MessageCircle className="h-4 w-4" />
          Enquire Now
        </a>
      </div>
    </div>
  );
}
