"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import type { HeroSlide } from "./hero-data"

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    image: "/images/hero-bridal-edit.png",
    eyebrow: "Bridal Collection",
    title: ["Look Your Best", "On Your Big Day"],
    body: "925 silver necklaces, earrings and rings to complete your wedding look.",
    cta: { label: "Shop Bridal", href: "/store" },
    position: "object-[70%_center]",
  },
  {
    image: "/images/hero-signature-silver.png",
    eyebrow: "Everyday Wear",
    title: ["Simple Silver", "For Every Day"],
    body: "Light, comfortable rings and bracelets you can wear to work, college or anywhere.",
    cta: { label: "Shop Everyday", href: "/store" },
    position: "object-[65%_center]",
  },
  {
    image: "/images/shop-by-occasion_festive.png",
    eyebrow: "Festive Collection",
    title: ["Get Ready For", "The Festive Season"],
    body: "Jhumkas and necklaces that look perfect with your saree or suit.",
    cta: { label: "Shop Festive", href: "/store" },
    // Mirrored so the model sits on the right, clear of the headline.
    position: "object-[50%_6%] -scale-x-100",
  },
]

const INTERVAL = 6500

export default function HeroV2({ slides }: { slides?: HeroSlide[] | null }) {
  const SLIDES = slides && slides.length ? slides : DEFAULT_SLIDES
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (paused) return
    if (SLIDES.length < 2) return
    const id = setTimeout(() => setI((n) => (n + 1) % SLIDES.length), INTERVAL)
    return () => clearTimeout(id)
  }, [i, paused, SLIDES.length])

  const slide = SLIDES[i] ?? SLIDES[0]

  return (
    <section
      className="relative isolate overflow-hidden bg-[var(--color-plum-deep)] text-white h-[78svh] min-h-[520px] max-h-[860px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {/* Images — all mounted, crossfaded, with a slow push-in */}
      {SLIDES.map((s, idx) => (
        <motion.div
          key={`${idx}-${s.image}`}
          className="absolute inset-0 -z-10"
          initial={false}
          animate={{
            opacity: idx === i ? 1 : 0,
            scale: idx === i && !reduce ? 1.06 : 1,
          }}
          transition={{
            opacity: { duration: 1.1, ease: "easeInOut" },
            scale: { duration: INTERVAL / 1000 + 1.5, ease: "linear" },
          }}
          aria-hidden={idx !== i}
        >
          <Image
            src={s.image}
            alt=""
            fill
            priority={idx === 0}
            sizes="100vw"
            className={`object-cover ${s.position ?? "object-center"}`}
          />
        </motion.div>
      ))}

      {/* Scrims: bottom on mobile, left on desktop */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1c0a14] via-[#1c0a14]/55 to-transparent small:bg-gradient-to-r small:from-[#1c0a14]/90 small:via-[#1c0a14]/45 small:to-transparent" />

      <div className="page-container h-full flex flex-col justify-end small:justify-center pb-16 small:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[720px]"
          >
            {slide.eyebrow && (
            <p className="flex items-center gap-3 text-[0.6875rem] small:text-[0.75rem] font-medium uppercase tracking-[0.32em] text-[var(--color-gold-light)]">
              <span className="h-px w-8 bg-[var(--color-gold)]" />
              {slide.eyebrow}
            </p>
            )}
            {/* Always exactly two lines: each half is its own non-wrapping line,
                sized so the longest title still fits a 375px phone. */}
            <h1 className="mt-5 font-display font-medium leading-[0.95] text-[2.375rem] xsmall:text-[3.25rem] small:text-[4.5rem] medium:text-[5.25rem]">
              <span className="block whitespace-nowrap">{slide.title[0]}</span>
              <em className="block whitespace-nowrap font-normal text-[var(--color-gold-light)]">
                {slide.title[1]}
              </em>
            </h1>
            {slide.body && (
            <p className="mt-5 max-w-[440px] text-[0.9375rem] small:text-[1.0625rem] leading-relaxed text-white/75">
              {slide.body}
            </p>
            )}
            <div className="mt-9 flex flex-wrap items-center gap-3 small:gap-4">
              <LocalizedClientLink
                href={slide.cta.href}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[linear-gradient(135deg,#fed65b_0%,#D4AF37_55%,#C4A030_100%)] py-2 pl-7 pr-2 text-[0.875rem] font-bold uppercase tracking-[0.14em] text-[var(--color-plum-deep)] shadow-[0_12px_32px_-10px_rgba(212,175,55,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-10px_rgba(212,175,55,0.8)]"
              >
                {/* Light sweep on hover */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,0.55)_50%,transparent_70%)] transition-transform duration-700 ease-out group-hover:translate-x-full"
                />
                <span className="relative">{slide.cta.label}</span>
                <span
                  aria-hidden
                  className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-plum-deep)] text-[var(--color-gold-light)] transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </LocalizedClientLink>
              <LocalizedClientLink
                href={slide.secondary?.href ?? "/store"}
                className="inline-flex items-center rounded-full border border-white/50 bg-white/10 px-7 py-[0.9rem] text-[0.875rem] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-[var(--color-plum-deep)]"
              >
                {slide.secondary?.label ?? "View All"}
              </LocalizedClientLink>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Counter + progress */}
      {SLIDES.length > 1 && (
      <div className="absolute bottom-6 left-0 right-0">
        <div className="page-container flex items-center justify-end gap-4">
          <span className="font-display text-lg tabular-nums text-white/80">
            {String(i + 1).padStart(2, "0")}
            <span className="text-white/40"> / {String(SLIDES.length).padStart(2, "0")}</span>
          </span>
          <div className="flex gap-2">
            {SLIDES.map((s, idx) => (
              <button
                key={`${idx}-${s.image}`}
                type="button"
                onClick={() => setI(idx)}
                aria-label={`Show slide ${idx + 1}: ${s.eyebrow || s.title[0]}`}
                aria-current={idx === i}
                className="relative h-[2px] w-10 small:w-14 overflow-hidden bg-white/25"
              >
                {idx === i && (
                  <motion.span
                    key={`${i}-${paused}`}
                    className="absolute inset-y-0 left-0 bg-[var(--color-gold-light)]"
                    initial={{ width: paused ? "100%" : "0%" }}
                    animate={{ width: "100%" }}
                    transition={{
                      duration: paused ? 0 : INTERVAL / 1000,
                      ease: "linear",
                    }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
      )}
    </section>
  )
}
