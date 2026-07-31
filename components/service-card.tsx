import { Check } from "lucide-react";
import { DynamicIcon } from "@/lib/icon-map";
import type { Service } from "@/lib/data/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="card-surface group h-full rounded-4xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-panel-lg">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf/10 text-forest transition-colors group-hover:bg-leaf group-hover:text-white dark:text-leaf-400">
        <DynamicIcon name={service.icon} className="h-5 w-5" />
      </span>
      <h3 className="mt-5 text-lg font-semibold text-ink-900 dark:text-paper">
        {service.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-muted dark:text-paper/65">
        {service.summary}
      </p>
      <ul className="mt-4 space-y-2">
        {service.points.map((point) => (
          <li key={point} className="flex items-start gap-2 text-sm text-ink-900/80 dark:text-paper/75">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}
