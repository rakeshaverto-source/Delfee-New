import Image from "next/image"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { getProductPrice } from "@lib/util/get-product-price"

export default function ProductCardV2({
  product,
  className = "",
}: {
  product: HttpTypes.StoreProduct
  className?: string
}) {
  const { cheapestPrice } = getProductPrice({ product })
  const thumbnail = product.thumbnail || "/images/fallback-no-image.png"
  const hoverImage =
    product.images?.find((img) => img.url && img.url !== thumbnail)?.url ||
    null
  // Only badges the shop set — no invented labels.
  const badge = (product.metadata?.badge as string) || null
  const onSale = cheapestPrice?.price_type === "sale"

  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className={`group block rounded-2xl bg-white p-2.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.6)] ${className}`}
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-[var(--color-bg-secondary)]">
        <Image
          src={thumbnail}
          alt={product.title || ""}
          fill
          sizes="(max-width: 1024px) 50vw, 25vw"
          className={`object-cover transition-all duration-700 group-hover:scale-105 ${
            hoverImage ? "small:group-hover:opacity-0" : ""
          }`}
        />
        {hoverImage && (
          <Image
            src={hoverImage}
            alt=""
            aria-hidden
            fill
            sizes="25vw"
            className="hidden small:block object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
        )}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex justify-between gap-2">
          {badge ? (
            <span className="rounded-full bg-white/95 px-3 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-plum-deep)]">
              {badge}
            </span>
          ) : (
            <span />
          )}
          {onSale && cheapestPrice?.percentage_diff && (
            <span className="rounded-full bg-[var(--color-plum-deep)] px-2.5 py-1 text-[0.625rem] font-semibold text-white">
              {cheapestPrice.percentage_diff}% OFF
            </span>
          )}
        </div>
      </div>
      <div className="px-1.5 pt-3 pb-1.5">
        <h3 className="text-[0.9375rem] font-medium leading-snug text-[var(--color-plum-deep)] line-clamp-2 min-h-[2.6em]">
          {product.title}
        </h3>
        <p className="mt-2 flex items-baseline gap-2">
          <span className="text-[1rem] font-semibold text-[var(--color-text-primary)]">
            {cheapestPrice?.calculated_price || ""}
          </span>
          {onSale && (
            <span className="text-[0.8125rem] line-through text-[var(--color-text-muted)]">
              {cheapestPrice?.original_price}
            </span>
          )}
        </p>
      </div>
    </LocalizedClientLink>
  )
}
