import { HttpTypes } from "@medusajs/types"
import { Truck } from "lucide-react"

import { convertToLocale } from "@lib/util/money"

/** Store-wide policy: standard shipping is free on orders above ₹5,000. */
const FREE_SHIPPING_FROM = 5000

/**
 * Progress toward free shipping, measured on the tax-inclusive item total
 * (the same prices the shopper sees on each piece).
 */
export default function FreeShippingBar({ cart }: { cart: HttpTypes.StoreCart }) {
  const spent = Number((cart as any).item_total ?? cart.total ?? 0)
  const left = Math.max(0, FREE_SHIPPING_FROM - spent)
  const pct = Math.min(100, Math.round((spent / FREE_SHIPPING_FROM) * 100))
  const money = (n: number) =>
    convertToLocale({
      amount: n,
      currency_code: cart.currency_code || "inr",
      maximumFractionDigits: 0,
      locale: "en-IN",
    })

  return (
    <div className="rounded-[1.5rem] border border-[var(--color-gold)]/40 bg-gradient-to-r from-[#fbf3df] via-[#fdf9ef] to-white px-5 py-4 small:px-6">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-plum-deep)] text-[var(--color-gold-light)]">
          <Truck size={16} strokeWidth={1.8} />
        </span>
        <p className="text-[0.875rem] text-[var(--color-text-secondary)]">
          {left > 0 ? (
            <>
              You&apos;re{" "}
              <strong className="font-display text-[1.125rem] font-bold text-[var(--color-plum-deep)] [font-variant-numeric:lining-nums]">
                {money(left)}
              </strong>{" "}
              away from <strong className="font-semibold text-[var(--color-plum-deep)]">free shipping</strong>
            </>
          ) : (
            <>
              <strong className="font-semibold text-[var(--color-plum-deep)]">
                You&apos;ve unlocked free shipping
              </strong>{" "}
              on this order ✦
            </>
          )}
        </p>
      </div>
      <div
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--color-plum)]/10"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progress toward free shipping"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-[var(--color-gold-dark)] to-[var(--color-gold-light)] transition-[width] duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
