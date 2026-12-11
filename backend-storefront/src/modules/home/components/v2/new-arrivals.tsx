import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ProductCardV2 from "./product-card"

/** Product grid on the same deep plum as the hero photos, white cards on top. */
export default function NewArrivalsV2({
  products,
}: {
  products: HttpTypes.StoreProduct[]
}) {
  if (!products.length) return null
  // Full rows only: 8 when we have them, else 4.
  const items = products.length >= 8 ? products.slice(0, 8) : products.slice(0, 4)

  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-plum-deep)] py-16 small:py-24">
      {/* Soft glow, like the light falling on the hero backdrops */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(213,150,179,0.22),transparent_60%)]"
      />
      <div className="page-container">
        <div className="mb-10 small:mb-14 text-center">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
            Just In
          </p>
          <h2 className="mt-3 font-display font-medium text-[2.5rem] small:text-[3.25rem] leading-none text-white">
            New Arrivals
          </h2>
          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#D4AF37]/60" />
            <span className="text-[var(--color-gold)] text-[0.75rem]">✦</span>
            <span className="h-px w-10 bg-[#D4AF37]/60" />
          </div>
          <p className="mx-auto mt-5 max-w-[460px] text-[0.9375rem] text-white/70">
            Fresh designs in 925 sterling silver, just added to the collection.
          </p>
        </div>

        <div className="grid grid-cols-2 small:grid-cols-4 gap-x-4 gap-y-6 small:gap-6">
          {items.map((p) => (
            <ProductCardV2 key={p.id} product={p} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <LocalizedClientLink
            href="/store"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-gold)] px-8 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-plum-deep)] hover:bg-white transition-colors"
          >
            View All New Arrivals →
          </LocalizedClientLink>
        </div>
      </div>
    </section>
  )
}
