"use client"

import { ArrowRight, Lock, RotateCcw, ShieldCheck } from "lucide-react"

import CartTotals from "@modules/common/components/cart-totals"
import DiscountCode from "@modules/checkout/components/discount-code"
import GiftCardCode from "@modules/checkout/components/gift-card-code"
import { GIFT_CARDS_ENABLED } from "@lib/constants"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

type SummaryProps = {
  cart: HttpTypes.StoreCart & {
    promotions: HttpTypes.StorePromotion[]
  }
}

function getCheckoutStep(cart: HttpTypes.StoreCart) {
  // Delivery is auto-selected when the address is saved, so the only manual
  // entry points are the address step (if incomplete) or payment.
  if (!cart?.shipping_address?.address_1 || !cart.email) {
    return "address"
  }
  return "payment"
}

const ASSURANCES = [
  { Icon: ShieldCheck, label: "925 sterling silver" },
  { Icon: RotateCcw, label: "7-day easy returns" },
  { Icon: Lock, label: "Secure payments" },
]

const Summary = ({ cart }: SummaryProps) => {
  const step = getCheckoutStep(cart)

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-[var(--color-lavender)] bg-white shadow-[0_24px_48px_-36px_rgba(67,24,48,0.35)]">
      <div
        className="h-1 bg-gradient-to-r from-[var(--color-gold-dark)] via-[var(--color-gold-light)] to-[var(--color-gold-dark)]"
        aria-hidden
      />
      <div className="flex flex-col gap-6 p-6 small:p-8">
        <h2 className="font-display text-[1.875rem] font-semibold leading-none text-[var(--color-plum-deep)]">
          Order Summary
        </h2>

        <DiscountCode cart={cart} />
        {GIFT_CARDS_ENABLED && <GiftCardCode cart={cart} />}

        <div className="h-px w-full bg-[var(--color-lavender)]" />

        <CartTotals totals={cart} />

        <LocalizedClientLink
          href={"/checkout?step=" + step}
          data-testid="checkout-button"
          className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[var(--color-plum-deep)] py-4 text-[0.8125rem] font-bold uppercase tracking-[0.2em] text-[var(--color-gold-light)] shadow-[0_16px_28px_-14px_rgba(67,24,48,0.7)] transition-all hover:bg-[var(--color-plum)] active:scale-[0.98]"
        >
          <Lock size={14} strokeWidth={2} />
          Checkout securely
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </LocalizedClientLink>

        <ul className="grid grid-cols-3 gap-2 border-t border-[var(--color-lavender)] pt-5 text-center text-[0.6875rem] leading-snug text-[var(--color-text-muted)]">
          {ASSURANCES.map(({ Icon, label }) => (
            <li key={label} className="flex flex-col items-center gap-1.5">
              <Icon size={18} strokeWidth={1.5} className="text-[var(--color-gold-dark)]" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Summary
