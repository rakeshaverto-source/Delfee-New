"use client"

import { ReactNode, useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

/**
 * Horizontal snap-scroll track with prev/next arrows on desktop. Arrows hide
 * at either end; touch users just swipe.
 */
export default function CarouselTrack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const update = useCallback(() => {
    const el = ref.current
    if (!el) return
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    update()
    el.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      el.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [update])

  const scrollBy = (dir: 1 | -1) => {
    const el = ref.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" })
  }

  const arrow =
    "hidden small:flex absolute top-[38%] -translate-y-1/2 z-10 w-11 h-11 items-center justify-center rounded-full bg-white text-[var(--color-plum)] border border-[var(--color-border)] shadow-[0_6px_20px_rgba(67,24,48,0.12)] hover:bg-[var(--color-plum)] hover:text-white hover:border-[var(--color-plum)] transition-all duration-300"

  return (
    <div className="relative">
      {canPrev && (
        <button
          type="button"
          aria-label="Previous products"
          onClick={() => scrollBy(-1)}
          className={`${arrow} -left-5`}
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
        </button>
      )}
      <div
        ref={ref}
        className="-mx-6 px-6 small:mx-0 small:px-0 flex gap-4 small:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
      >
        {children}
      </div>
      {canNext && (
        <button
          type="button"
          aria-label="Next products"
          onClick={() => scrollBy(1)}
          className={`${arrow} -right-5`}
        >
          <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
        </button>
      )}
    </div>
  )
}
