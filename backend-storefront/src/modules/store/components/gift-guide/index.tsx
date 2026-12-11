import LocalizedClientLink from "@modules/common/components/localized-client-link"

/**
 * Gift guide shown above the product grid on a recipient page
 * (/store?tag=wife). It answers the two questions a gift buyer arrives with —
 * "what does she like?" and "what fits my budget?" — before the full listing.
 *
 * Idea cards open the matching category; budget chips set `?price=min-max`,
 * which ProductListingClient applies as its price filter.
 */
type Idea = { category: string; name: string; why: string }

const GUIDES: Record<string, { ideas: Idea[] }> = {
  mother: {
    ideas: [
      { category: "pendants", name: "Pendant Sets", why: "Graceful pieces she can wear every day" },
      { category: "chains", name: "Chains", why: "A classic she'll never take off" },
      { category: "earrings", name: "Earrings", why: "Timeless studs and drops" },
      { category: "bracelets", name: "Bracelets", why: "Elegant on the wrist, easy to wear" },
    ],
  },
  wife: {
    ideas: [
      { category: "rings", name: "Rings", why: "A promise she wears on her hand" },
      { category: "mangalsutras", name: "Mangalsutras", why: "Light, modern and made for daily wear" },
      { category: "necklaces", name: "Necklace Sets", why: "For anniversaries and big days" },
      { category: "earrings", name: "Earrings", why: "A sparkle she'll wear everywhere" },
    ],
  },
  girlfriend: {
    ideas: [
      { category: "pendants", name: "Pendant Sets", why: "Close to her heart, every day" },
      { category: "bracelets", name: "Bracelets", why: "A sweet everyday reminder of you" },
      { category: "rings", name: "Rings", why: "Delicate bands she'll love stacking" },
      { category: "earrings", name: "Earrings", why: "Cute studs to dainty drops" },
    ],
  },
  sister: {
    ideas: [
      { category: "earrings", name: "Earrings", why: "Trendy pairs for every outfit" },
      { category: "bracelets", name: "Bracelets", why: "Easy to wear, easy to love" },
      { category: "anklets", name: "Anklets", why: "Playful, pretty and so her" },
      { category: "pendants", name: "Pendant Sets", why: "A keepsake she'll treasure" },
    ],
  },
  daughter: {
    ideas: [
      { category: "earrings", name: "Earrings", why: "Light studs, gentle on the ears" },
      { category: "anklets", name: "Anklets", why: "Her first piece of silver" },
      { category: "pendants", name: "Pendant Sets", why: "A charm to grow up with" },
      { category: "bracelets", name: "Bracelets", why: "Dainty pieces for little wrists" },
    ],
  },
  friend: {
    ideas: [
      { category: "bracelets", name: "Bracelets", why: "The perfect friendship gift" },
      { category: "earrings", name: "Earrings", why: "Pairs she'll show off everywhere" },
      { category: "rings", name: "Rings", why: "Stackable and fun" },
      { category: "chains", name: "Chains", why: "Simple, stylish, everyday" },
    ],
  },
}

const BUDGETS = [
  { label: "Under ₹1,000", value: "500-1000" },
  { label: "₹1,000 – ₹3,000", value: "1000-3000" },
  { label: "₹3,000 – ₹5,000", value: "3000-5000" },
  { label: "Above ₹5,000", value: "5000-50000" },
]

export const hasGiftGuide = (tag?: string) => Boolean(tag && GUIDES[tag])

export default function GiftGuide({ tag, price }: { tag: string; price?: string }) {
  const guide = GUIDES[tag]
  if (!guide) return null

  return (
    <section className="content-container pt-8 small:pt-10">
      <div className="rounded-[1.5rem] border border-[#D4AF37]/30 bg-[var(--color-bg-primary)] p-5 small:p-8">
        <div className="flex flex-col gap-1 small:flex-row small:items-end small:justify-between">
          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-gold-dark)]">
              Gift Guide
            </p>
            <h2 className="mt-2 font-display text-[1.75rem] small:text-[2.125rem] leading-none text-[var(--color-plum-deep)]">
              What she&apos;ll <em className="text-[var(--color-gold-dark)]">love</em>
            </h2>
          </div>
          <p className="text-[0.8125rem] text-[var(--color-text-secondary)]">
            Our most-loved ideas, picked for her.
          </p>
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-3 small:grid-cols-4 small:gap-4">
          {guide.ideas.map((idea, i) => (
            <li key={idea.category}>
              <LocalizedClientLink
                href={`/categories/${idea.category}`}
                className="group flex h-full flex-col rounded-2xl border border-[#D4AF37]/25 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF37]/70 hover:shadow-[0_14px_30px_-20px_rgba(67,24,48,0.5)]"
              >
                <span className="font-display text-[0.9375rem] text-[var(--color-gold-dark)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-1 font-display text-[1.375rem] leading-tight text-[var(--color-plum-deep)]">
                  {idea.name}
                </span>
                <span className="mt-1 flex-1 text-[0.8125rem] leading-snug text-[var(--color-text-secondary)]">
                  {idea.why}
                </span>
                <span className="mt-3 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-plum)] group-hover:text-[var(--color-gold-dark)]">
                  Explore <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </LocalizedClientLink>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col gap-3 border-t border-[#D4AF37]/25 pt-5 small:flex-row small:items-center">
          <p className="shrink-0 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-[var(--color-plum)]">
            Shop by budget
          </p>
          <div className="flex flex-wrap gap-2">
            {BUDGETS.map((b) => {
              const active = price === b.value
              return (
                <LocalizedClientLink
                  key={b.value}
                  href={
                    active
                      ? `/store?tag=${tag}#products`
                      : `/store?tag=${tag}&price=${b.value}#products`
                  }
                  className={`rounded-full border px-4 py-1.5 text-[0.8125rem] font-medium transition-colors ${
                    active
                      ? "border-[var(--color-plum-deep)] bg-[var(--color-plum-deep)] text-white"
                      : "border-[#D4AF37]/50 bg-white text-[var(--color-plum-deep)] hover:border-[var(--color-plum-deep)]"
                  }`}
                >
                  {b.label}
                  {active && <span className="ml-1.5">×</span>}
                </LocalizedClientLink>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
