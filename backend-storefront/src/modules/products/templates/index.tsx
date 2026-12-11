import React, { Suspense } from "react"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"
import ProductGallery from "@modules/products/components/gallery"
import ProductInfo from "@modules/products/components/product-info"
import ProductDetails from "@modules/products/components/product-details"
import ProductReviewsSection from "@modules/products/components/reviews/section"
import RelatedProducts from "@modules/products/components/related-products"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { getProductPrice } from "@lib/util/get-product-price"

// ─── Mobile Sticky Bar (Client) ──────────────────────
import MobileStickyBar from "@modules/products/components/mobile-sticky-bar"
import RecentlyViewedTracker from "@modules/products/components/recently-viewed-tracker"
import { getProductReviews } from "@lib/data/reviews"
import { listStoreCoupons } from "@lib/data/promotions"

/** "₹1,299.00" -> "₹1,299" (matches the buy box). */
const tidyPrice = (v?: string | null) => (v ? v.replace(/\.00(?!\d)/, "") : v)

// ─── Breadcrumb ──────────────────────────────────────
function Breadcrumb({ product }: { product: HttpTypes.StoreProduct }) {
  const category = (product as any).categories?.[0]
  const collection = product.collection

  // Priority: category > collection > "Products"
  const middle = category
    ? { label: category.name, href: `/categories/${category.handle}` }
    : collection
      ? { label: collection.title, href: `/collections/${collection.handle}` }
      : { label: "Products", href: "/store" }

  return (
    <nav className="flex items-center gap-2 mb-6 text-[0.75rem] font-medium tracking-[0.04em] text-[var(--color-text-muted)]">
      <LocalizedClientLink href="/" className="hover:text-[var(--color-plum)] transition-colors duration-200">
        Home
      </LocalizedClientLink>
      <span className="text-[var(--color-border)]">/</span>
      <LocalizedClientLink href={middle.href} className="hover:text-[var(--color-plum)] transition-colors duration-200">
        {middle.label}
      </LocalizedClientLink>
      <span className="text-[var(--color-border)]">/</span>
      <span className="text-[var(--color-text-primary)] capitalize">{product.title}</span>
    </nav>
  )
}

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
  images: HttpTypes.StoreProductImage[] | undefined
  isLoggedIn: boolean
  initialWishlisted: boolean
}

const ProductTemplate = async ({
  product,
  region,
  countryCode,
  images,
  isLoggedIn,
  initialWishlisted,
}: ProductTemplateProps) => {
  if (!product || !product.id) return notFound()

  // Rating summary for the PDP header (stars + count). Same fetch the reviews
  // section uses below — deduped/cached by Next, so no extra round-trip.
  const { summary: reviewSummary } = await getProductReviews(product.id)

  // Publicly advertisable coupon codes for this product (offers strip in the
  // buy box). Cached for 5 min and failure-tolerant — never blocks the page.
  const coupons = await listStoreCoupons(product.id)

  // Price shown in the mobile sticky bar (mirrors the buy box).
  const { cheapestPrice: stickyPrice } = getProductPrice({ product })

  // Media = product images (videos auto-detected by extension) + any URLs in
  // metadata.videos (array or comma-separated string). Videos render as <video>.
  const VIDEO_RE = /\.(mp4|webm|mov|m4v|ogv)(\?.*)?$/i
  const productMeta = (product.metadata || {}) as Record<string, any>
  const metaVideos: string[] = Array.isArray(productMeta.videos)
    ? productMeta.videos
    : typeof productMeta.videos === "string"
      ? productMeta.videos.split(",").map((s: string) => s.trim()).filter(Boolean)
      : []
  const galleryMedia = [
    ...(images || product.images || []).map((img) => ({
      id: img.id,
      url: img.url,
      type: (VIDEO_RE.test(img.url) ? "video" : "image") as "image" | "video",
    })),
    ...metaVideos.map((url, i) => ({
      id: `meta-video-${i}`,
      url,
      type: "video" as "image" | "video",
    })),
  ]

  return (
    <div className="relative bg-[var(--color-bg-primary)] min-h-screen font-outfit">
      {/* Product hero — a soft lavender-to-cream band behind gallery + buy box */}
      <div className="pdp-hero-band">
      <div className="content-container pt-6 pb-12 small:pb-16">
        <Breadcrumb product={product} />

        {/* Centred two columns: the photo card stays pinned on the left while
            the right column — a stack of cards (buy box, assurances, delivery,
            offers, description, specs) — scrolls past it. */}
        <div className="grid grid-cols-1 medium:grid-cols-[minmax(0,35rem)_minmax(0,1fr)] gap-6 medium:gap-10 items-start">
          {/* Left: one photo at a modest size, thumbnails underneath. Pinned
              while the buy box scrolls, where the whole gallery fits. */}
          <div className="medium:self-stretch">
            <div className="pdp-gallery-sticky">
              <ProductGallery
                media={galleryMedia}
                title={product.title || "Product"}
                similarHref={product.categories?.[0]?.handle ? `/categories/${product.categories[0].handle}` : undefined}
              />
            </div>
          </div>

          {/* Right: buy box, then the description cards */}
          <div className="flex flex-col gap-3">
            <ProductInfo
              product={product}
              region={region}
              isLoggedIn={isLoggedIn}
              initialWishlisted={initialWishlisted}
              reviewSummary={reviewSummary}
              coupons={coupons}
            />
            <ProductDetails product={product} compact />
          </div>
        </div>
      </div>
      </div>

      {/* Related products */}
      <Suspense fallback={<SkeletonRelatedProducts />}>
        <RelatedProducts product={product} countryCode={countryCode} />
      </Suspense>

      {/* Reviews */}
      <div className="content-container py-12 small:py-20">
        <Suspense fallback={null}>
          <ProductReviewsSection productId={product.id} />
        </Suspense>
      </div>

      {/* Mobile sticky Add to Cart bar */}
      <MobileStickyBar
        title={product.title || ""}
        price={tidyPrice(stickyPrice?.calculated_price) || "—"}
        originalPrice={
          stickyPrice?.price_type === "sale" ? tidyPrice(stickyPrice.original_price) : null
        }
      />

      {/* Records the product visit for the /store recently-viewed strip */}
      <RecentlyViewedTracker productId={product.id} />

      {/* Bottom spacer for mobile sticky bar */}
      <div className="h-16 small:hidden" />

      <style>{`
        .pdp-hero-band {
          background: linear-gradient(180deg, #f6efe8 0%, var(--color-bg-primary) 100%);
        }
        /* top = sticky site header (~159px) + breathing room; only where the
           whole gallery card (~560px) fits beneath it. */
        @media (min-width: 1280px) and (min-height: 760px) {
          .pdp-gallery-sticky { position: sticky; top: 180px; }
        }
      `}</style>

    </div>
  )
}

export default ProductTemplate
