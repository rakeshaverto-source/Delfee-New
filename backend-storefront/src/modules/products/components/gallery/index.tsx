"use client"

import { useState, useRef, useEffect } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { ZoomIn, X, ChevronLeft, ChevronRight, Play, LayoutGrid } from "lucide-react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type MediaItem = { id: string; url: string; type: "image" | "video" }

type GalleryProps = {
  media: MediaItem[]
  title: string
  /** Where "See similar" leads (the product's category); hidden when absent. */
  similarHref?: string
}

const FALLBACK = "/images/fallback-no-image.png"

// Tallest the lightbox media area may get, leaving room for the thumbnail strip
const MEDIA_MAX_VH = 70

export default function ProductGallery({ media, title, similarHref }: GalleryProps) {
  const railRef = useRef<HTMLDivElement>(null)
  const allMedia: MediaItem[] = media.length
    ? media
    : [{ id: "fb", url: FALLBACK, type: "image" }]

  // Open on the first image (not a video) when possible
  const firstImageIndex = Math.max(
    0,
    allMedia.findIndex((m) => m.type === "image")
  )
  const posterUrl =
    allMedia.find((m) => m.type === "image")?.url || FALLBACK

  const [selected, setSelected] = useState(firstImageIndex)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  // Natural aspect ratio (w/h) per video, read from metadata — used to size the lightbox
  const [aspects, setAspects] = useState<Record<string, number>>({})
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => setMounted(true), [])

  const current = allMedia[selected] ?? allMedia[0]
  const isVideo = current.type === "video"
  // Only videos drive the popup's shape; images stay square
  const lightboxAspect = isVideo ? aspects[current.id] : undefined

  const rememberAspect = (id: string) => (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const v = e.currentTarget
    if (v.videoWidth && v.videoHeight) {
      setAspects((a) => (a[id] ? a : { ...a, [id]: v.videoWidth / v.videoHeight }))
    }
  }

  const prev = () => setSelected((s) => (s - 1 + allMedia.length) % allMedia.length)
  const next = () => setSelected((s) => (s + 1) % allMedia.length)

  // Keep the chosen thumbnail visible in the rail (horizontal scroll only, so
  // the page itself never jumps).
  useEffect(() => {
    const rail = railRef.current
    const btn = rail?.children[selected] as HTMLElement | undefined
    if (!rail || !btn) return
    const left = btn.offsetLeft - rail.offsetLeft
    if (left < rail.scrollLeft) rail.scrollTo({ left: left - 4, behavior: "smooth" })
    else if (left + btn.offsetWidth > rail.scrollLeft + rail.clientWidth)
      rail.scrollTo({ left: left + btn.offsetWidth - rail.clientWidth + 4, behavior: "smooth" })
  }, [selected])

  return (
    <>
      <motion.div
        ref={ref}
        className="flex flex-col-reverse gap-3 w-full max-w-[35rem] mx-auto medium:mx-0 rounded-2xl bg-white border border-[#ece4dc] p-3 shadow-[0_8px_28px_rgba(93,46,70,0.05)]"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        {/* Thumbnail rail — scrolls horizontally */}
        {allMedia.length > 1 && (
          // A row under the photo at every size; scrolls sideways when there
          // are more thumbnails than fit.
          <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#ece4dc] text-[var(--color-plum)] transition-colors hover:border-[var(--color-gold)] hover:bg-[#faf6f1]"
          >
            <ChevronLeft size={16} />
          </button>
          <div ref={railRef} className="relative flex flex-1 min-w-0 gap-2.5 overflow-x-auto no-scrollbar p-1">
            {allMedia.map((m, i) => (
              <button
                key={m.id}
                onClick={() => setSelected(i)}
                aria-label={`Show photo ${i + 1}`}
                className={`relative w-14 h-14 small:w-[4.5rem] small:h-[4.5rem] rounded-lg overflow-hidden shrink-0 bg-white transition-all duration-200 ${
                  selected === i
                    ? "ring-2 ring-[var(--color-gold)] ring-offset-2 ring-offset-white"
                    : "opacity-70 hover:opacity-100 border border-[var(--color-lavender)]"
                }`}
              >
                {m.type === "video" ? (
                  <>
                    <video
                      src={m.url}
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover bg-black"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                      <Play size={16} className="text-white fill-white" />
                    </span>
                  </>
                ) : (
                  <Image src={m.url} alt={`${title} ${i + 1}`} fill className="object-cover" sizes="80px" />
                )}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#ece4dc] text-[var(--color-plum)] transition-colors hover:border-[var(--color-gold)] hover:bg-[#faf6f1]"
          >
            <ChevronRight size={16} />
          </button>
          </div>
        )}

        {/* Main media */}
        <div className="relative flex-1 min-w-0 group">
          {/*
            No hover zoom: the photo holds still until clicked. "Expand" opens
            the lightbox, which is where a closer look belongs.

            `pdp-gallery-main` caps the square by viewport HEIGHT on desktop, so
            on a short screen the image shrinks instead of pushing the thumbnail
            rail below the fold.
          */}
          <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white w-full h-full"
              >
                {isVideo ? (
                  <video
                    src={current.url}
                    controls
                    playsInline
                    preload="metadata"
                    poster={posterUrl}
                    onLoadedMetadata={rememberAspect(current.id)}
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <Image
                    src={current.url}
                    alt={title}
                    data-pdp-main-image
                    width={800}
                    height={800}
                    // Product shots carry a wide white margin; a slight zoom
                    // lets the piece fill the frame. Lightbox shows it uncropped.
                    className="w-full h-full object-cover scale-[1.18] cursor-zoom-in"
                    onClick={() => setLightboxOpen(true)}
                    priority
                    sizes="(max-width: 768px) 100vw, 58vw"
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {/* See similar + position dots, along the bottom of the photo */}
            {similarHref && !isVideo && (
              <LocalizedClientLink
                href={similarHref}
                className="absolute bottom-4 left-4 z-10 flex items-center gap-1.5 rounded-full border border-[#ece4dc] bg-white/90 px-3 py-1.5 text-[0.6875rem] font-semibold text-[var(--color-plum-deep)] shadow-sm backdrop-blur-sm transition-colors hover:border-[var(--color-gold)]"
              >
                <LayoutGrid size={12} className="text-[var(--color-gold-dark)]" /> See similar
              </LocalizedClientLink>
            )}
            {allMedia.length > 1 && !isVideo && (
              <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5" aria-hidden>
                {allMedia.map((m, i) => (
                  <span
                    key={m.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${i === selected ? "w-4 bg-[#5D2E46]" : "w-1.5 bg-[#5D2E46]/30"}`}
                  />
                ))}
              </div>
            )}

            {/* Expand button — opens lightbox (videos open at their own aspect ratio) */}
            <button
              onClick={() => setLightboxOpen(true)}
              className={`absolute ${isVideo ? "bottom-16" : "bottom-5"} right-5 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-sm shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[0.6875rem] font-medium text-[var(--color-text-secondary)] hover:bg-white hover:shadow-md z-10`}
            >
              <ZoomIn size={13} /> Expand
            </button>

            {/* Nav arrows */}
            {allMedia.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); prev() }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white z-10"
                >
                  <ChevronLeft size={18} className="text-[var(--color-text-primary)]" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); next() }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white z-10"
                >
                  <ChevronRight size={18} className="text-[var(--color-text-primary)]" />
                </button>
              </>
            )}

            {/* Media counter */}
            {allMedia.length > 1 && (
              <div className="absolute bottom-5 left-5 px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm text-[0.6875rem] font-medium text-[var(--color-text-secondary)] opacity-0 group-hover:opacity-100 transition-opacity">
                {selected + 1} / {allMedia.length}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Lightbox — portalled to body, card-style popup (images only) */}
      {mounted && lightboxOpen && createPortal(
        <motion.div
          className="fixed inset-0 flex items-center justify-center"
          style={{ zIndex: 99999, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setLightboxOpen(false)}
        >
          <motion.div
            className="relative w-[92vw] max-w-[800px] rounded-2xl overflow-hidden bg-white shadow-2xl"
            // The panel is sized to the media, not the other way round. Images
            // are square, so on a short window the height limit has to come off
            // the panel's WIDTH — otherwise the square shrank inside a panel
            // that stayed 800px wide and the photo sat against the left edge
            // with a band of empty white beside it.
            style={{
              width: `min(92vw, 800px, calc(${MEDIA_MAX_VH}vh * ${lightboxAspect ?? 1}))`,
            }}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top bar */}
            <div className="h-1 bg-gradient-to-r from-[var(--color-plum)] to-[var(--color-gold)]" />

            {/* Close button */}
            <button
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[var(--color-bg-secondary)] flex items-center justify-center hover:bg-[var(--color-lavender)] transition-colors"
              style={{ zIndex: 10 }}
              onClick={() => setLightboxOpen(false)}
            >
              <X size={18} className="text-[var(--color-text-secondary)]" />
            </button>

            {/* Media area — square for images, the video's own aspect ratio for videos */}
            <div
              className={`relative bg-[var(--color-bg-primary)] ${lightboxAspect ? "" : "aspect-square"}`}
              style={lightboxAspect ? { aspectRatio: String(lightboxAspect) } : undefined}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {current.type === "video" ? (
                    <video
                      src={current.url}
                      controls
                      autoPlay
                      playsInline
                      onLoadedMetadata={rememberAspect(current.id)}
                      className="w-full h-full object-contain bg-black"
                    />
                  ) : (
                    <Image
                      src={current.url}
                      alt={title}
                      fill
                      className="object-contain p-6"
                      sizes="800px"
                      priority
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Prev / Next */}
              {allMedia.length > 1 && (
                <>
                  <button
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 shadow-sm flex items-center justify-center hover:bg-white hover:shadow-md transition-all z-10"
                    onClick={prev}
                  >
                    <ChevronLeft size={20} className="text-[var(--color-text-primary)]" />
                  </button>
                  <button
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 shadow-sm flex items-center justify-center hover:bg-white hover:shadow-md transition-all z-10"
                    onClick={next}
                  >
                    <ChevronRight size={20} className="text-[var(--color-text-primary)]" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom bar — thumbnails + counter */}
            {allMedia.length > 1 && (
              <div className="flex items-center justify-center gap-3 py-4 px-6 border-t border-[var(--color-lavender)]">
                {allMedia.map((m, i) => (
                  <button
                    key={m.id}
                    onClick={() => setSelected(i)}
                    className={`relative w-14 h-14 rounded-lg overflow-hidden shrink-0 transition-all duration-200 ${
                      selected === i
                        ? "ring-2 ring-[var(--color-gold)] ring-offset-1"
                        : "opacity-40 hover:opacity-70 border border-[var(--color-lavender)]"
                    }`}
                  >
                    {m.type === "video" ? (
                      <>
                        <video src={m.url} muted playsInline preload="metadata" className="w-full h-full object-cover bg-black" />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                          <Play size={12} className="text-white fill-white" />
                        </span>
                      </>
                    ) : (
                      <Image src={m.url} alt="" fill className="object-cover" sizes="56px" />
                    )}
                  </button>
                ))}
                <span className="ml-3 text-[0.75rem] font-medium text-[var(--color-text-muted)] tabular-nums">
                  {selected + 1} / {allMedia.length}
                </span>
              </div>
            )}
          </motion.div>
        </motion.div>,
        document.body
      )}
    </>
  )
}
