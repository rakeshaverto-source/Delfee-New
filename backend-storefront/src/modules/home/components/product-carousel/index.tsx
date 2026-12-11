import Image from "next/image"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { getProductPrice } from "@lib/util/get-product-price"
import SectionHeading from "../section-heading"
import CarouselTrack from "../carousel-track"

export default function ProductCarousel({
  products,
}: {
  products: HttpTypes.StoreProduct[]
  region?: HttpTypes.StoreRegion
}) {
  if (!products.length) return null

  return (
    <section className="bg-white py-14 small:py-20">
      <div className="page-container">
        <SectionHeading
          eyebrow="Just In"
          title="New Arrivals"
          action={{ label: "View all", href: "/store" }}
        />

        <CarouselTrack>
          {products.map((product) => {
            const { cheapestPrice } = getProductPrice({ product })
            const thumbnail =
              product.thumbnail || "/images/fallback-no-image.png"
            // Second photo, shown on hover (desktop) — the first image that
            // isn't the thumbnail itself.
            const hoverImage =
              product.images?.find((img) => img.url && img.url !== thumbnail)
                ?.url || null
            // Only show a badge the shop actually set on the product — no
            // invented "Bestseller" labels.
            const badge = (product.metadata?.badge as string) || null
            const onSale = cheapestPrice?.price_type === "sale"

            return (
              <LocalizedClientLink
                key={product.id}
                href={`/products/${product.handle}`}
                className="group snap-start shrink-0 w-[46%] xsmall:w-[31%] small:w-[calc((100%-4.5rem)/4)]"
              >
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[var(--color-bg-secondary)]">
                  <Image
                    src={thumbnail}
                    alt={product.title || ""}
                    fill
                    className={`object-cover transition-all duration-700 group-hover:scale-105 ${
                      hoverImage ? "small:group-hover:opacity-0" : ""
                    }`}
                    sizes="(max-width: 512px) 46vw, (max-width: 1024px) 31vw, 25vw"
                  />
                  {hoverImage && (
                    <Image
                      src={hoverImage}
                      alt=""
                      aria-hidden
                      fill
                      className="hidden small:block object-cover opacity-0 scale-105 transition-all duration-700 group-hover:opacity-100 group-hover:scale-100"
                      sizes="25vw"
                    />
                  )}
                  {badge && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-plum)]">
                      {badge}
                    </span>
                  )}
                  {onSale && cheapestPrice?.percentage_diff && (
                    <span className="absolute top-3 right-3 px-2 py-1 rounded-full bg-[var(--color-plum)] text-[0.625rem] font-semibold text-white">
                      -{cheapestPrice.percentage_diff}%
                    </span>
                  )}
                </div>

                <div className="pt-3 small:pt-4">
                  <h3 className="text-[0.875rem] small:text-[0.9375rem] text-[var(--color-text-primary)] line-clamp-1 group-hover:text-[var(--color-plum)] transition-colors">
                    {product.title}
                  </h3>
                  <p className="mt-0.5 text-[0.75rem] small:text-[0.8125rem] text-[var(--color-text-muted)] line-clamp-1">
                    {product.subtitle || "925 Sterling Silver"}
                  </p>
                  <p className="mt-2 flex items-baseline gap-2">
                    <span className="font-semibold text-[0.9375rem] text-[var(--color-plum)]">
                      {cheapestPrice?.calculated_price || ""}
                    </span>
                    {onSale && (
                      <span className="text-[0.75rem] line-through text-[var(--color-text-muted)]">
                        {cheapestPrice?.original_price}
                      </span>
                    )}
                  </p>
                </div>
              </LocalizedClientLink>
            )
          })}
        </CarouselTrack>
      </div>
    </section>
  )
}
