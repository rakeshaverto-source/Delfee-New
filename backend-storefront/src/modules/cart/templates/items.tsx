import { HttpTypes } from "@medusajs/types"

import Item from "@modules/cart/components/item"
import SkeletonLineItem from "@modules/skeletons/components/skeleton-line-item"
import repeat from "@lib/util/repeat"

type ItemsTemplateProps = {
  cart?: HttpTypes.StoreCart
}

const HIDDEN_ADDON_HANDLES = new Set(["gift-wrap"])

const ItemsTemplate = ({ cart }: ItemsTemplateProps) => {
  // Filter out add-on line items (gift wrap, etc.) — they have their own UI
  const items = cart?.items?.filter(
    (it: any) =>
      !HIDDEN_ADDON_HANDLES.has(it.product_handle) &&
      !HIDDEN_ADDON_HANDLES.has(it.variant?.product?.handle)
  )

  // One card, pieces separated by hairlines.
  return (
    <section
      aria-label="Items in your bag"
      className="rounded-[1.75rem] border border-[var(--color-lavender)] bg-white px-5 shadow-[0_24px_48px_-36px_rgba(67,24,48,0.35)] small:px-7"
    >
      <div className="divide-y divide-[var(--color-lavender)]">
        {items
          ? items
              .sort((a, b) =>
                (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
              )
              .map((item) => (
                <Item
                  key={item.id}
                  item={item}
                  currencyCode={cart?.currency_code || "inr"}
                />
              ))
          : repeat(3).map((i) => <SkeletonLineItem key={i} />)}
      </div>
    </section>
  )
}

export default ItemsTemplate
