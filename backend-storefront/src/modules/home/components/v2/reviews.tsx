"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import type { Review } from "../testimonials"

/**
 * Real customer reviews only (CMS Admin → Reviews, or approved product
 * reviews when the source is "dynamic"). With none, the section is hidden
 * rather than showing placeholder quotes a shopper would take as genuine.
 */
export default function ReviewsV2({ reviews }: { reviews?: Review[] | null }) {
  const items = (reviews || []).map((r) => ({
    text: r.text,
    name: r.name,
  }))
  const [i, setI] = useState(0)
  const go = (d: number) => setI((n) => (n + d + items.length) % items.length)
  const r = items[i]

  if (!r) return null

  return (
    <section className="bg-white py-20 small:py-28">
      <div className="page-container max-w-[1000px] text-center">
        <p className="flex items-center justify-center gap-3 text-[0.6875rem] uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
          <span className="h-px w-8 bg-[var(--color-gold)]" />
          Love Letters
          <span className="h-px w-8 bg-[var(--color-gold)]" />
        </p>

        <div className="mt-8 flex justify-center gap-1 text-[var(--color-gold)]">
          {Array.from({ length: 5 }).map((_, k) => (
            <Star key={k} className="h-4 w-4 fill-current" />
          ))}
        </div>

        <div className="relative mt-8 min-h-[260px] small:min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <blockquote className="font-display text-[1.625rem] small:text-[2.25rem] leading-[1.25] text-[var(--color-plum-deep)]">
                {r.text}
              </blockquote>
              <figcaption className="mt-8 text-[0.75rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-text-secondary)]">
                {r.name}
                <span className="mx-3 text-[var(--color-gold)]">✦</span>
                <span className="text-[var(--color-text-muted)]">Verified Buyer</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        {items.length > 1 && (
          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous review"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-plum-deep)] hover:bg-[var(--color-plum-deep)] hover:text-white hover:border-[var(--color-plum-deep)] transition-colors"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <span className="font-display text-lg tabular-nums text-[var(--color-text-muted)]">
              {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next review"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-plum-deep)] hover:bg-[var(--color-plum-deep)] hover:text-white hover:border-[var(--color-plum-deep)] transition-colors"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
