"use client"

import { useState } from "react"
import { Gift, Check } from "lucide-react"

import { toggleGiftWrap } from "@lib/data/cart"
import { convertToLocale } from "@lib/util/money"

const GIFT_WRAP_PRICE = 50

export default function GiftWrapToggle({
  initial,
  currencyCode,
}: {
  initial: boolean
  currencyCode: string
}) {
  const [enabled, setEnabled] = useState(initial)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const formattedPrice = convertToLocale({
    amount: GIFT_WRAP_PRICE,
    currency_code: currencyCode,
  })

  const onToggle = async () => {
    const next = !enabled
    setSaving(true)
    setError(null)
    // Optimistic toggle
    setEnabled(next)
    const res = await toggleGiftWrap(next)
    setSaving(false)
    if (!res.ok) {
      setEnabled(!next)
      setError(res.error || "Could not update gift wrap.")
    }
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={saving}
      data-testid="gift-wrap-toggle"
      className={`w-full flex items-center gap-4 p-5 small:px-7 rounded-[1.75rem] border text-left transition-all ${
        enabled
          ? "border-[var(--color-gold)] bg-gradient-to-r from-[#fbf3df] to-white shadow-[0_18px_36px_-28px_rgba(196,160,48,0.7)]"
          : "border-[var(--color-lavender)] bg-white hover:border-[var(--color-gold)]"
      } ${saving ? "opacity-70 cursor-wait" : "cursor-pointer"}`}
    >
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-colors ${
          enabled
            ? "bg-[var(--color-gold)] text-[var(--color-plum-deep)]"
            : "bg-[var(--color-plum-deep)] text-[var(--color-gold-light)]"
        }`}
      >
        {enabled ? <Check size={20} strokeWidth={2.4} /> : <Gift size={20} strokeWidth={1.5} />}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-display text-[1.25rem] small:text-[1.375rem] font-semibold leading-tight text-[var(--color-plum-deep)]">
            {enabled ? "Gift wrap added" : "Add gift wrap"}
          </span>
          <span className="font-display text-[1.0625rem] font-bold [font-variant-numeric:lining-nums] text-[var(--color-gold-dark)]">
            +{formattedPrice}
          </span>
        </div>
        <p className="text-[0.78125rem] text-[var(--color-text-secondary)] mt-1 leading-snug">
          Signature box, hand-tied ribbon, and a complimentary note card.
        </p>
        {error && (
          <p className="text-[0.71875rem] text-red-600 mt-1.5">{error}</p>
        )}
      </div>
      <div
        className={`relative w-10 h-6 rounded-full transition-colors shrink-0 ${
          enabled ? "bg-[var(--color-gold)]" : "bg-[var(--color-border)]"
        }`}
        aria-hidden="true"
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform shadow-sm ${
            enabled ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </div>
    </button>
  )
}
