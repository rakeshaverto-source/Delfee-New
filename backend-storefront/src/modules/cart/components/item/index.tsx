"use client"

import { useOptimistic, useState, useTransition } from "react"
import { Minus, Plus, Trash2 } from "lucide-react"

import { updateLineItem, deleteLineItem } from "@lib/data/cart"
import { HttpTypes } from "@medusajs/types"
import ErrorMessage from "@modules/checkout/components/error-message"
import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LineItemUnitPrice from "@modules/common/components/line-item-unit-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "@modules/products/components/thumbnail"
import { convertToLocale } from "@lib/util/money"

type ItemProps = {
  item: HttpTypes.StoreCartLineItem
  type?: "full" | "preview"
  currencyCode: string
}

const MAX_QTY = 10

const Item = ({ item, type = "full", currencyCode }: ItemProps) => {
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  // Optimistic state: the quantity number and the "removed" flag flip
  // instantly in the browser, then reconcile to the server's truth once the
  // cart revalidation lands. Line totals still come from the server.
  const [optimisticQty, setOptimisticQty] = useOptimistic(item.quantity)
  const [optimisticRemoved, setOptimisticRemoved] = useOptimistic(false)

  // Clamp to available stock (when inventory is managed) as well as the sane
  // per-line max, so the stepper can't overshoot what the server will accept.
  const invQty = (item.variant as any)?.inventory_quantity
  const maxQty =
    (item.variant as any)?.manage_inventory && typeof invQty === "number"
      ? Math.max(1, Math.min(MAX_QTY, invQty))
      : MAX_QTY

  const setQuantity = (next: number) => {
    if (next < 1 || next > maxQty || next === optimisticQty) return
    setError(null)
    startTransition(async () => {
      setOptimisticQty(next)
      try {
        await updateLineItem({ lineId: item.id, quantity: next })
      } catch (e: any) {
        setError(e?.message || "Could not update quantity")
      }
    })
  }

  const remove = () => {
    setError(null)
    startTransition(async () => {
      setOptimisticRemoved(true)
      try {
        await deleteLineItem(item.id)
      } catch (e: any) {
        setError(e?.message || "Could not remove item")
      }
    })
  }

  // Vanish instantly on remove; if the server call fails the optimistic flag
  // rolls back and the row reappears with the error.
  if (optimisticRemoved) {
    return null
  }

  // Compact preview row (used by mini-cart / cart dropdown)
  if (type === "preview") {
    return (
      <div className="flex items-start gap-3 py-3" data-testid="product-row">
        <LocalizedClientLink
          href={`/products/${item.product_handle}`}
          className="block w-16 shrink-0"
        >
          <div className="rounded-lg overflow-hidden border border-[var(--color-border)]">
            <Thumbnail
              thumbnail={item.thumbnail}
              images={item.variant?.product?.images}
              size="square"
            />
          </div>
        </LocalizedClientLink>
        <div className="flex-1 min-w-0">
          <LocalizedClientLink
            href={`/products/${item.product_handle}`}
            className="text-[0.8125rem] font-semibold text-[var(--color-text-primary)] line-clamp-1 hover:text-[var(--color-plum)] transition-colors"
            data-testid="product-title"
          >
            {item.product_title}
          </LocalizedClientLink>
          <LineItemOptions variant={item.variant} data-testid="product-variant" />
          <div className="text-[0.71875rem] text-[var(--color-text-muted)] mt-0.5 flex items-center gap-1 flex-wrap">
            <span>{optimisticQty} ×</span>
            <span className="text-[var(--color-text-primary)]">
              <LineItemUnitPrice
                item={item}
                style="tight"
                currencyCode={currencyCode}
              />
            </span>
          </div>
        </div>
        <div className="text-[0.84375rem] font-bold text-[var(--color-plum)] tabular-nums shrink-0">
          <LineItemPrice
            item={item}
            style="tight"
            currencyCode={currencyCode}
          />
        </div>
      </div>
    )
  }

  // Full row on /cart
  const money = (n?: number | null) =>
    convertToLocale({
      amount: Number(n || 0),
      currency_code: currencyCode,
      maximumFractionDigits: Number(n || 0) % 1 === 0 ? 0 : 2,
      locale: "en-IN",
    })
  const total = Number(item.total ?? 0)
  const original = Number(item.original_total ?? 0)
  const reduced = original > total
  // "Size 12" rather than "Variant: 12" when the option name is known.
  const fromVariant = ((item.variant as any)?.options || [])
    .filter((o: any) => o?.value)
    .map((o: any) => [o.option?.title || "", o.value] as [string, unknown])
  const opts: [string, unknown][] = fromVariant.length
    ? fromVariant
    : Object.entries((item as any).variant_option_values || {})
  const optionLabel = opts.length
    ? opts.map(([k, v]) => `${k} ${v}`.trim()).join(" · ")
    : item.variant?.title && item.variant.title !== "Default variant"
      ? item.variant.title
      : null

  return (
    <div
      className={`flex gap-4 py-5 transition-opacity small:gap-6 small:py-6 ${isPending ? "opacity-60" : ""}`}
      data-testid="product-row"
    >
      <LocalizedClientLink
        href={`/products/${item.product_handle}`}
        className="group block w-24 shrink-0 small:w-32"
      >
        <div className="overflow-hidden rounded-2xl bg-[#f6f1ea] ring-1 ring-[var(--color-lavender)]">
          <div className="transition-transform duration-500 group-hover:scale-105">
            <Thumbnail
              thumbnail={item.thumbnail}
              images={item.variant?.product?.images}
              size="square"
            />
          </div>
        </div>
      </LocalizedClientLink>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.25em] text-[var(--color-gold-dark)]">
              925 Sterling Silver
            </p>
            <LocalizedClientLink
              href={`/products/${item.product_handle}`}
              className="mt-1 line-clamp-2 font-display text-[1.25rem] font-semibold leading-tight text-[var(--color-plum-deep)] transition-colors hover:text-[var(--color-plum)] small:text-[1.5rem]"
              data-testid="product-title"
            >
              {item.product_title}
            </LocalizedClientLink>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[0.8125rem] text-[var(--color-text-muted)]">
              {optionLabel && (
                <span
                  className="rounded-full bg-[var(--color-lavender)]/60 px-2.5 py-0.5 font-medium text-[var(--color-plum)]"
                  data-testid="product-variant"
                >
                  {optionLabel}
                </span>
              )}
              {optimisticQty > 1 && (
                <span className="[font-variant-numeric:lining-nums]">
                  {money(item.unit_price)} each
                </span>
              )}
            </div>
          </div>

          <div className="shrink-0 text-right">
            <p
              className="whitespace-nowrap font-display text-[1.375rem] font-bold leading-none text-[var(--color-plum-deep)] [font-variant-numeric:lining-nums] small:text-[1.625rem]"
              data-testid="product-price"
            >
              {money(total)}
            </p>
            {reduced && (
              <p
                className="mt-1 whitespace-nowrap text-[0.8125rem] text-[var(--color-text-muted)] line-through [font-variant-numeric:lining-nums]"
                data-testid="product-original-price"
              >
                {money(original)}
              </p>
            )}
          </div>
        </div>

        {/* Qty pill + remove */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div className="inline-flex items-center rounded-full border border-[var(--color-border)] bg-white p-1">
            <button
              type="button"
              onClick={() => setQuantity(optimisticQty - 1)}
              disabled={isPending || optimisticQty <= 1}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-plum-deep)] transition-colors hover:bg-[var(--color-lavender)] disabled:opacity-30 disabled:hover:bg-transparent"
              aria-label="Decrease quantity"
              data-testid="product-decrease-button"
            >
              <Minus size={13} />
            </button>
            <span className="min-w-[2rem] text-center font-display text-[1.125rem] font-bold text-[var(--color-plum-deep)] [font-variant-numeric:lining-nums]">
              {optimisticQty}
            </span>
            <button
              type="button"
              onClick={() => setQuantity(optimisticQty + 1)}
              disabled={isPending || optimisticQty >= maxQty}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-plum-deep)] transition-colors hover:bg-[var(--color-lavender)] disabled:opacity-30 disabled:hover:bg-transparent"
              aria-label="Increase quantity"
              data-testid="product-increase-button"
            >
              <Plus size={13} />
            </button>
          </div>

          <button
            type="button"
            onClick={remove}
            disabled={isPending}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)] transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
            aria-label="Remove item"
            data-testid="product-delete-button"
          >
            <Trash2 size={13} strokeWidth={1.8} />
            Remove
          </button>
        </div>

        {error && (
          <ErrorMessage error={error} data-testid="product-error-message" />
        )}
      </div>
    </div>
  )
}

export default Item
