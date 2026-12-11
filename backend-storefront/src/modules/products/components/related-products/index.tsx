import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { HttpTypes } from "@medusajs/types"
import ProductCard from "@modules/categories/components/product-card"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type RelatedProductsProps = {
  product: HttpTypes.StoreProduct
  countryCode: string
}

const SHOW = 4

export default async function RelatedProducts({
  product,
  countryCode,
}: RelatedProductsProps) {
  const region = await getRegion(countryCode)

  if (!region) {
    return null
  }

  // One extra, since the current product may come back in the results.
  const queryParams: HttpTypes.StoreProductListParams = {
    is_giftcard: false,
    limit: SHOW + 1,
  }

  if (region?.id) {
    queryParams.region_id = region.id
  }
  if (product.collection_id) {
    queryParams.collection_id = [product.collection_id]
  }
  if (product.tags?.length) {
    queryParams.tag_id = product.tags
      .map((t) => t.id)
      .filter(Boolean) as string[]
  }

  const products = await listProducts({
    queryParams,
    countryCode,
  }).then(({ response }) =>
    response.products.filter((p) => p.id !== product.id).slice(0, SHOW)
  )

  if (!products.length) {
    return null
  }

  const category = (product as any).categories?.[0]
  const viewAll = category ? `/categories/${category.handle}` : "/store"

  return (
    <section className="bg-white pt-10 pb-16 small:pt-12 small:pb-20">
      <div className="content-container">
        <header className="mb-8 flex flex-col items-center text-center">
          <p className="flex items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-gold-dark)]">
            <span className="h-px w-8 bg-[var(--color-gold)]" aria-hidden />
            Curated for you
            <span className="h-px w-8 bg-[var(--color-gold)]" aria-hidden />
          </p>
          <h2 className="mt-2 font-display text-[1.75rem] leading-tight text-[var(--color-plum-deep)] small:text-[2.25rem]">
            Complete the <em className="italic text-[var(--color-plum)]">Look</em>
          </h2>
        </header>

        {/* One card per row on a phone (< 512px), matching the listing grids. */}
        <ul className="grid grid-cols-1 gap-4 xsmall:grid-cols-2 small:grid-cols-4">
          {products.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} region={region} />
            </li>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <LocalizedClientLink
            href={viewAll}
            className="inline-flex items-center gap-2 border-b border-[var(--color-gold)] pb-1 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-plum)] transition-colors hover:text-[var(--color-plum-deep)]"
          >
            {category ? `View all ${category.name}` : "Shop the collection"} →
          </LocalizedClientLink>
        </div>
      </div>
    </section>
  )
}
