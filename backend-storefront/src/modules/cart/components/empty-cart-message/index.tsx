import Image from "next/image"
import { ArrowRight, Heart, Truck } from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import RecentlyViewed from "@modules/store/components/recently-viewed"

/** Where to start browsing, as photo tiles. */
const STARTS = [
  {
    label: "For Her",
    note: "Necklaces, earrings & more",
    href: "/store?for=women",
    image: "/images/shop-by-gender_for-her.png",
  },
  {
    label: "For Him",
    note: "Rings, chains & bracelets",
    href: "/store?for=men",
    image: "/images/shop-by-gender_for-him.png",
  },
  {
    label: "New Arrivals",
    note: "Fresh designs every week",
    href: "/store?sortBy=created_at",
    image: "/images/promo-banner_new-arrivals.png",
  },
  {
    label: "Bestsellers",
    note: "Most loved silver picks",
    href: "/store",
    image: "/images/promo-banner_bestsellers.png",
  },
]

export default function EmptyCartMessage({
  regionId,
}: {
  regionId?: string
}) {
  return (
    <div className="font-outfit" data-testid="empty-cart-message">
      {/* Hero: a plum cover, copy on the left, the silver model on the right */}
      <section
        className="relative overflow-hidden rounded-[2rem]"
        style={{
          background:
            "radial-gradient(70% 90% at 78% 45%, #93506f 0%, #6a2f50 45%, #3a1229 100%)",
        }}
      >
        <div className="relative z-10 grid items-end small:grid-cols-[1.1fr_1fr]">
          <div className="px-6 pb-10 pt-12 text-center small:py-20 small:pl-14 small:pr-0 small:text-left">
            <p className="flex items-center justify-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-gold-light)] small:justify-start">
              <span className="h-px w-8 bg-[var(--color-gold)]" aria-hidden />
              Your bag
            </p>
            <h1 className="mt-4 font-display text-[2.75rem] font-semibold leading-[0.95] text-[#fdf7ee] small:text-[4.25rem]">
              Your bag is empty,
              <br />
              <em className="bg-gradient-to-b from-[#fbe7a1] to-[#c99a32] bg-clip-text font-semibold text-transparent">
                for now.
              </em>
            </h1>
            <p className="mx-auto mt-5 max-w-md text-[0.9375rem] leading-relaxed text-white/75 small:mx-0 small:text-[1rem]">
              Handcrafted 925 sterling silver, made to be worn every day. Find
              the piece that feels like yours.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 xsmall:flex-row xsmall:justify-center small:justify-start">
              <LocalizedClientLink
                href="/store"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--color-gold-light)] px-8 py-4 text-[0.8125rem] font-bold uppercase tracking-[0.18em] text-[var(--color-plum-deep)] shadow-[0_14px_28px_-14px_rgba(0,0,0,0.6)] transition-all hover:bg-white active:scale-[0.98]"
              >
                Start shopping
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/account/wishlist"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 text-[0.8125rem] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <Heart size={15} />
                Your wishlist
              </LocalizedClientLink>
            </div>

            <LocalizedClientLink
              href="/track-order"
              className="mt-6 inline-flex items-center gap-2 text-[0.8125rem] text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              <Truck size={14} />
              Already ordered? Track your order
            </LocalizedClientLink>
          </div>

          {/* Model */}
          <div className="relative mx-auto aspect-[984/1232] w-[70%] max-w-[22rem] small:w-[82%] small:max-w-[26rem]">
            <Image
              src="/images/home/shop-women-silver.png"
              alt="Woman wearing Delfee silver jewellery"
              fill
              priority
              sizes="(max-width: 1024px) 70vw, 420px"
              className="object-contain object-bottom"
            />
          </div>
        </div>
      </section>

      {/* Where to start */}
      <section className="py-12 small:py-16">
        <div className="mb-8 text-center">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-gold-dark)]">
            Where to begin
          </p>
          <h2 className="mt-2 font-display text-[2.25rem] font-semibold leading-none text-[var(--color-plum-deep)] small:text-[2.75rem]">
            Start with a <em className="text-[var(--color-gold-dark)]">favourite</em>
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-3 small:grid-cols-4 small:gap-5">
          {STARTS.map((s) => (
            <LocalizedClientLink key={s.label} href={s.href} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-secondary)]">
                <Image
                  src={s.image}
                  alt={s.label}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#2a0b1c]/85 to-transparent" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 small:p-5">
                  <div>
                    <p className="font-display text-[1.375rem] font-semibold leading-none text-white small:text-[1.75rem]">
                      {s.label}
                    </p>
                    <p className="mt-1 hidden text-[0.75rem] text-white/75 xsmall:block">
                      {s.note}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/90 text-[var(--color-plum-deep)] transition-all group-hover:-rotate-45 group-hover:bg-[var(--color-gold-light)]">
                    <ArrowRight size={15} />
                  </span>
                </div>
              </div>
            </LocalizedClientLink>
          ))}
        </div>
      </section>

      {/* Recently viewed — hidden when the customer has no history */}
      {regionId && (
        <div className="-mx-4 small:-mx-0">
          <RecentlyViewed regionId={regionId} />
        </div>
      )}
    </div>
  )
}
