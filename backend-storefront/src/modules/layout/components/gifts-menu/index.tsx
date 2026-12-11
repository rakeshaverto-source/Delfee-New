import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

/**
 * "Gifts" entry in the desktop category bar, with a hover/focus mega-panel.
 * Same routes as the homepage Gift For / Occasions sections and the store's
 * budget presets, so every link lands on a filtered listing.
 *
 * The panel is absolutely positioned against the nearest positioned ancestor
 * (the category bar), so it spans the full bar width.
 */
const RECIPIENTS = [
  { tag: "mother", name: "Mother" },
  { tag: "wife", name: "Wife" },
  { tag: "girlfriend", name: "Girlfriend" },
  { tag: "sister", name: "Sister" },
  { tag: "daughter", name: "Daughter" },
  { tag: "friend", name: "Best Friend" },
]

const OCCASIONS = [
  { tag: "bridal", name: "Wedding" },
  { tag: "birthday", name: "Birthday" },
  { tag: "anniversary", name: "Anniversary" },
  { tag: "festive", name: "Festive" },
  { tag: "everyday", name: "Everyday" },
]

const BUDGETS = [
  { value: "500-1000", label: "Under ₹1,000" },
  { value: "1000-3000", label: "₹1,000 – ₹3,000" },
  { value: "3000-5000", label: "₹3,000 – ₹5,000" },
  { value: "5000-50000", label: "Above ₹5,000" },
]

const heading = "mb-4 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-dark)]"
const link =
  "text-[0.875rem] text-[var(--color-text-secondary)] transition-colors duration-200 hover:text-[var(--color-plum)]"

export default function GiftsMenu() {
  return (
    <div className="group/gifts flex h-full items-center">
      <LocalizedClientLink
        href="/store?tag=gifting"
        className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--color-plum)] px-4 py-1.5 text-[0.8125rem] font-semibold tracking-wide text-white transition-colors duration-300 hover:bg-[var(--color-plum-deep)] group-focus-within/gifts:bg-[var(--color-plum-deep)]"
        aria-haspopup="true"
      >
        <svg className="h-4 w-4 text-[var(--color-gold-light)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
        </svg>
        Gifts
        <svg className="h-3 w-3 transition-transform duration-300 group-hover/gifts:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </LocalizedClientLink>

      <div className="invisible absolute inset-x-0 top-full z-40 translate-y-1 border-y border-[var(--color-lavender)] bg-white opacity-0 shadow-[0_24px_48px_-24px_rgba(67,24,48,0.35)] transition-all duration-200 group-hover/gifts:visible group-hover/gifts:translate-y-0 group-hover/gifts:opacity-100 group-focus-within/gifts:visible group-focus-within/gifts:translate-y-0 group-focus-within/gifts:opacity-100">
        <div className="content-container grid grid-cols-[1fr_1fr_1fr_1.35fr] gap-10 py-9">
          <div>
            <p className={heading}>Gifts For</p>
            <ul className="space-y-2.5">
              {RECIPIENTS.map((r) => (
                <li key={r.tag}>
                  <LocalizedClientLink href={`/store?tag=${r.tag}`} className={link}>
                    {r.name}
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={heading}>By Occasion</p>
            <ul className="space-y-2.5">
              {OCCASIONS.map((o) => (
                <li key={o.tag}>
                  <LocalizedClientLink href={`/store?tag=${o.tag}`} className={link}>
                    {o.name}
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={heading}>By Budget</p>
            <ul className="flex flex-col items-start gap-2">
              {BUDGETS.map((b) => (
                <li key={b.value}>
                  <LocalizedClientLink
                    href={`/store?price=${b.value}#products`}
                    className="inline-block rounded-full border border-[var(--color-lavender)] px-3.5 py-1.5 text-[0.8125rem] text-[var(--color-text-secondary)] transition-colors duration-200 hover:border-[var(--color-gold)] hover:bg-[#D4AF37]/10 hover:text-[var(--color-plum)]"
                  >
                    {b.label}
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
          </div>

          <LocalizedClientLink
            href="/store?tag=gifting"
            className="group/card relative block h-full min-h-[200px] overflow-hidden rounded-2xl"
          >
            <Image
              src="/images/promo-grid_personalized_gifts.png"
              alt="Ready-to-gift silver jewellery"
              fill
              sizes="360px"
              className="object-cover transition-transform duration-700 group-hover/card:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#431830]/90 via-[#431830]/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-light)]">
                Not sure what to pick?
              </p>
              <p className="mt-1 font-display text-[1.6rem] leading-tight">Ready to Gift</p>
              <span className="mt-2 inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold">
                Shop gifts
                <span className="transition-transform duration-300 group-hover/card:translate-x-1">→</span>
              </span>
            </div>
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}
