import Link from "next/link";
import { Sun, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-leaf/10 text-forest dark:text-leaf-400">
        <Sun className="h-8 w-8" />
      </span>
      <h1 className="mt-6 font-display text-4xl font-bold text-ink-900 dark:text-paper">404</h1>
      <p className="mt-2 max-w-sm text-slate-muted dark:text-paper/65">
        This page couldn&rsquo;t be found. It may have moved or no longer exists.
      </p>
      <Link href="/" className="btn-primary mt-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  );
}
