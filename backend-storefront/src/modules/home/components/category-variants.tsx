import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

/**
 * Four alternative designs for the homepage "Shop by Category" section,
 * rendered side by side on /category-preview so one can be picked. Delete
 * this file (and the preview route) once a design is chosen.
 */

export type Cat = { name: string; handle: string; cover_image?: string | null }

const img = (c: Cat) => c.cover_image || "/images/fallback-no-image.png"

function Heading({ light }: { light?: boolean }) {
  return (
    <div className="text-center mb-8 small:mb-12">
      <p className="text-[0.6875rem] font-semibold tracking-[0.22em] uppercase text-[var(--color-gold-dark)] mb-2">
        925 Sterling Silver
      </p>
      <h2
        className={`font-wittgenstein text-[1.625rem] small:text-[2.25rem] leading-tight ${
          light ? "text-white" : "text-[var(--color-plum)]"
        }`}
      >
        Shop by Category
      </h2>
    </div>
  )
}

/** Horizontal scroller that centres when it fits and scrolls when it doesn't. */
function Row({ children, gap = "gap-5 small:gap-7" }: { children: React.ReactNode; gap?: string }) {
  return (
    <div className="overflow-x-auto no-scrollbar">
      <div className={`flex ${gap} px-6 py-4 w-max mx-auto`}>{children}</div>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────────────────
 * A — White cards floating on a pastel gradient with soft white waves
 * ───────────────────────────────────────────────────────────────────────── */
export function VariantA({ categories }: { categories: Cat[] }) {
  return (
    <section
      className="relative overflow-hidden py-14 small:py-20"
      style={{ background: "linear-gradient(120deg, #fdeee8 0%, #f8eef6 50%, #ece8f8 100%)" }}
    >
      {/* Waves */}
      <svg aria-hidden className="absolute top-0 left-0 w-full h-24 small:h-32" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path d="M0,60 C240,120 480,0 720,50 C960,100 1200,20 1440,60 L1440,0 L0,0 Z" fill="white" fillOpacity="0.55" />
        <path d="M0,30 C300,90 600,-10 900,40 C1100,75 1300,30 1440,45 L1440,0 L0,0 Z" fill="white" fillOpacity="0.5" />
      </svg>
      <svg aria-hidden className="absolute bottom-0 left-0 w-full h-24 small:h-32" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path d="M0,60 C240,0 480,120 720,70 C960,20 1200,100 1440,60 L1440,120 L0,120 Z" fill="white" fillOpacity="0.6" />
      </svg>

      <div className="relative">
        <Heading />
        <Row>
          {categories.map((c) => (
            <LocalizedClientLink
              key={c.handle}
              href={`/categories/${c.handle}`}
              className="group shrink-0 w-[140px] small:w-[176px] bg-white rounded-2xl p-2 shadow-[0_10px_30px_rgba(93,46,70,0.10)] hover:shadow-[0_18px_40px_rgba(93,46,70,0.18)] hover:-translate-y-1.5 transition-all duration-500"
            >
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <Image src={img(c)} alt={c.name} fill sizes="176px" className="object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="pt-3 pb-2 text-center">
                <p className="font-wittgenstein text-[1rem] small:text-[1.0625rem] text-[var(--color-plum)]">{c.name}</p>
                <p className="mt-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-gold-dark)]">Explore</p>
              </div>
            </LocalizedClientLink>
          ))}
        </Row>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────────────────
 * B — Polaroids pinned on dotted paper, tilted; straighten on hover
 * ───────────────────────────────────────────────────────────────────────── */
const TILTS = ["-rotate-[4deg]", "rotate-[3deg]", "-rotate-[2deg]", "rotate-[4deg]", "-rotate-[3deg]", "rotate-[2deg]"]
const TAPES = ["#f2d7a0", "#f4c9d7", "#d9e7d3", "#dcd2f0", "#f6dcc4", "#cfe3ec"]

export function VariantB({ categories }: { categories: Cat[] }) {
  return (
    <section
      className="relative overflow-hidden py-14 small:py-20"
      style={{
        backgroundColor: "#fbf6ef",
        backgroundImage: "radial-gradient(rgba(93,46,70,0.13) 1px, transparent 1.2px)",
        backgroundSize: "18px 18px",
      }}
    >
      <Heading />
      <Row gap="gap-6 small:gap-9">
        {categories.map((c, i) => (
          <LocalizedClientLink
            key={c.handle}
            href={`/categories/${c.handle}`}
            className={`group relative shrink-0 w-[140px] small:w-[172px] bg-white p-2.5 pb-3 shadow-[0_8px_22px_rgba(40,20,30,0.16)] ${TILTS[i % TILTS.length]} hover:rotate-0 hover:scale-105 hover:z-10 transition-transform duration-500`}
          >
            {/* Washi tape */}
            <span
              aria-hidden
              className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 opacity-80 rotate-[-3deg]"
              style={{ background: TAPES[i % TAPES.length] }}
            />
            <div className="relative aspect-square overflow-hidden">
              <Image src={img(c)} alt={c.name} fill sizes="172px" className="object-cover" />
            </div>
            <p className="pt-3 text-center font-wittgenstein italic text-[1rem] small:text-[1.125rem] text-[var(--color-plum)]">
              {c.name}
            </p>
          </LocalizedClientLink>
        ))}
      </Row>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────────────────
 * C — Gem-cut (octagon) gold frames on a faceted diamond background
 * ───────────────────────────────────────────────────────────────────────── */
const OCTAGON = "polygon(29% 0, 71% 0, 100% 29%, 100% 71%, 71% 100%, 29% 100%, 0 71%, 0 29%)"
const FACETS = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='80' height='70' viewBox='0 0 80 70'><g fill='none' stroke='#C4A030' stroke-opacity='0.16' stroke-width='0.8'><path d='M0 35 L20 0 L60 0 L80 35 L60 70 L20 70 Z'/><path d='M20 0 L40 35 L60 0 M0 35 L40 35 L80 35 M20 70 L40 35 L60 70'/></g></svg>`
)}")`

export function VariantC({ categories }: { categories: Cat[] }) {
  return (
    <section
      className="relative overflow-hidden py-14 small:py-20"
      style={{
        backgroundColor: "#fbf5ea",
        backgroundImage: `radial-gradient(ellipse 60% 70% at 50% 55%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 70%), ${FACETS}`,
        backgroundSize: "auto, 80px 70px",
      }}
    >
      <Heading />
      <Row gap="gap-6 small:gap-10">
        {categories.map((c) => (
          <LocalizedClientLink key={c.handle} href={`/categories/${c.handle}`} className="group shrink-0 w-[124px] small:w-[160px] flex flex-col items-center">
            {/* Gold octagon = frame; inner octagon = photo */}
            <div
              className="w-full aspect-square p-[3px] bg-gradient-to-br from-[#f3dc8c] via-[#C4A030] to-[#e9c349] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-[22.5deg]"
              style={{ clipPath: OCTAGON }}
            >
              <div className="relative w-full h-full overflow-hidden bg-white" style={{ clipPath: OCTAGON }}>
                <Image
                  src={img(c)}
                  alt={c.name}
                  fill
                  sizes="160px"
                  className="object-cover transition-transform duration-500 group-hover:-rotate-[22.5deg] group-hover:scale-110"
                />
              </div>
            </div>
            <p className="mt-4 flex items-center gap-1.5 font-semibold text-[0.875rem] small:text-[0.9375rem] text-[var(--color-plum)]">
              <span aria-hidden className="w-1.5 h-1.5 rotate-45 bg-[var(--color-gold)]" />
              {c.name}
            </p>
          </LocalizedClientLink>
        ))}
      </Row>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────────────────
 * D — Colour blocks: each category on its own pastel tile
 * ───────────────────────────────────────────────────────────────────────── */
const PASTELS = ["#fde4d6", "#e2f0e4", "#ebe3f6", "#fdf0c9", "#fbdbe5", "#dcecf4"]

export function VariantD({ categories }: { categories: Cat[] }) {
  return (
    <section className="relative overflow-hidden bg-white py-14 small:py-20">
      <Heading />
      <div className="page-container">
        <div className="grid grid-cols-2 xsmall:grid-cols-3 small:grid-cols-6 gap-3 small:gap-4">
          {categories.map((c, i) => (
            <LocalizedClientLink
              key={c.handle}
              href={`/categories/${c.handle}`}
              className="group relative rounded-3xl overflow-hidden px-4 pt-5 pb-4 flex flex-col items-center transition-transform duration-500 hover:-translate-y-1.5"
              style={{ background: PASTELS[i % PASTELS.length] }}
            >
              {/* Big soft circle behind the photo */}
              <span aria-hidden className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-white/40" />
              <div className="relative w-[86%] aspect-square rounded-full overflow-hidden border-4 border-white shadow-[0_8px_20px_rgba(0,0,0,0.10)]">
                <Image src={img(c)} alt={c.name} fill sizes="180px" className="object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <p className="relative mt-4 font-wittgenstein text-[1rem] small:text-[1.125rem] text-[var(--color-plum)] text-center leading-tight">{c.name}</p>
              <span aria-hidden className="relative mt-2 inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-[var(--color-plum)] group-hover:bg-[var(--color-plum)] group-hover:text-white transition-colors duration-300">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </LocalizedClientLink>
          ))}
        </div>
      </div>
    </section>
  )
}
