import { Metadata } from "next"

import { parseAudience } from "@lib/util/sku-audience"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import StoreTemplate from "@modules/store/templates"

export const metadata: Metadata = {
  title: "Store",
  description: "Explore all of our products.",
}

type Params = {
  searchParams: Promise<{
    sortBy?: SortOptions
    page?: string
    tag?: string
    /** Price band from the gift guide, e.g. `0-1000` (rupees). */
    price?: string
    /** Audience view — `men` or `women`, matched on the variant SKU prefix. */
    for?: string
  }>
  params: Promise<{
    countryCode: string
  }>
}

export default async function StorePage(props: Params) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const { sortBy, page, tag } = searchParams

  return (
    <StoreTemplate
      sortBy={sortBy}
      page={page}
      countryCode={params.countryCode}
      tag={tag}
      price={searchParams.price}
      audience={parseAudience(searchParams.for)}
    />
  )
}
