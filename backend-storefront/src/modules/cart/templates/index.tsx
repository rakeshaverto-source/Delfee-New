import { HttpTypes } from "@medusajs/types"

import ItemsTemplate from "./items"
import Summary from "./summary"
import EmptyCartMessage from "../components/empty-cart-message"
import SignInPrompt from "../components/sign-in-prompt"
import GiftWrapToggle from "../components/gift-wrap-toggle"
import FreeShippingBar from "../components/free-shipping-bar"

const GIFT_WRAP_HANDLE = "gift-wrap"

const isGiftWrap = (it: any) =>
  it.product_handle === GIFT_WRAP_HANDLE ||
  it.variant?.product?.handle === GIFT_WRAP_HANDLE

/** Bag → Details → Payment, with the bag step lit. */
const Steps = () => (
  <ol className="hidden items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] tablet:flex">
    {["Bag", "Details", "Payment"].map((s, i) => (
      <li key={s} className="flex items-center gap-3">
        {i > 0 && <span className="h-px w-8 bg-[var(--color-border)]" aria-hidden />}
        <span
          className={`flex items-center gap-2 ${
            i === 0 ? "text-[var(--color-plum-deep)]" : "text-[var(--color-text-muted)]"
          }`}
        >
          <span
            className={`flex h-6 w-6 items-center justify-center rounded-full text-[0.6875rem] tracking-normal ${
              i === 0
                ? "bg-[var(--color-plum-deep)] text-[var(--color-gold-light)]"
                : "border border-[var(--color-border)]"
            }`}
          >
            {i + 1}
          </span>
          {s}
        </span>
      </li>
    ))}
  </ol>
)

const CartTemplate = ({
  cart,
  customer,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) => {
  const isEmpty = !cart?.items?.length
  const pieces =
    cart?.items
      ?.filter((it) => !isGiftWrap(it))
      .reduce((s, it) => s + Number(it.quantity || 0), 0) || 0

  return (
    <div className="font-outfit bg-[var(--color-bg-primary)] pb-16 pt-8 small:pb-24 small:pt-12">
      <div className="content-container" data-testid="cart-container">
        {isEmpty ? (
          <EmptyCartMessage regionId={cart?.region_id || undefined} />
        ) : (
          <>
            {/* Page heading */}
            <header className="mb-8 flex flex-col gap-5 small:mb-10 tablet:flex-row tablet:items-end tablet:justify-between">
              <div>
                <p className="flex items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-gold-dark)]">
                  <span className="h-px w-8 bg-[var(--color-gold)]" aria-hidden />
                  Shopping bag
                </p>
                <h1 className="mt-3 font-display text-[2.75rem] font-semibold leading-none text-[var(--color-plum-deep)] small:text-[3.5rem]">
                  Your Bag{" "}
                  <em className="text-[1.5rem] font-medium text-[var(--color-gold-dark)] [font-variant-numeric:lining-nums] small:text-[1.75rem]">
                    ({pieces} {pieces === 1 ? "piece" : "pieces"})
                  </em>
                </h1>
              </div>
              <Steps />
            </header>

            <div className="grid grid-cols-1 items-start gap-8 small:grid-cols-[1fr_400px] small:gap-10 medium:grid-cols-[1fr_420px]">
              <div className="flex flex-col gap-5">
                <FreeShippingBar cart={cart} />
                <ItemsTemplate cart={cart} />
                <GiftWrapToggle
                  initial={
                    !!(cart.metadata as any)?.gift_wrap ||
                    (cart.items?.some(isGiftWrap) ?? false)
                  }
                  currencyCode={cart.currency_code || "inr"}
                />
                {!customer && <SignInPrompt />}
              </div>
              <div className="relative">
                <div className="sticky top-32 flex flex-col gap-y-6">
                  {cart && cart.region && <Summary cart={cart as any} />}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default CartTemplate
