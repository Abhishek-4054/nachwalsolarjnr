"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { Review } from "@/lib/data/misc";

export function TestimonialSlider({ reviews }: { reviews: Review[] }) {
  const [index, setIndex] = useState(0);
  const review = reviews[index];

  function next() {
    setIndex((i) => (i + 1) % reviews.length);
  }
  function prev() {
    setIndex((i) => (i - 1 + reviews.length) % reviews.length);
  }

  return (
    <div className="relative mx-auto max-w-3xl">
      <div className="card-surface relative overflow-hidden rounded-4xl p-8 sm:p-12">
        <Quote className="h-10 w-10 text-leaf/25" />
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="mb-4 flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < review.rating ? "fill-volt text-volt" : "text-slate-muted/30"
                  }`}
                />
              ))}
            </div>
            <p className="text-lg leading-relaxed text-ink-900 dark:text-paper sm:text-xl">
              &ldquo;{review.text}&rdquo;
            </p>
            <div className="mt-6 flex items-center justify-between">
              <div>
                <p className="font-semibold text-ink-900 dark:text-paper">{review.name}</p>
                <p className="text-sm text-slate-muted dark:text-paper/60">{review.location}</p>
              </div>
              <span className="eyebrow">{review.systemSize}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          onClick={prev}
          aria-label="Previous review"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 text-forest transition-colors hover:bg-leaf/10 dark:border-white/15 dark:text-leaf-400"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex gap-2">
          {reviews.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to review ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-leaf" : "w-2 bg-forest/20 dark:bg-white/20"
              }`}
            />
          ))}
        </div>
        <button
          onClick={next}
          aria-label="Next review"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 text-forest transition-colors hover:bg-leaf/10 dark:border-white/15 dark:text-leaf-400"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
