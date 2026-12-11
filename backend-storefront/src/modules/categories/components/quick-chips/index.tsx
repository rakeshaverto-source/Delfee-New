"use client"

/**
 * "Shop by budget" row above a listing. Each chip sets the same price range as
 * the sidebar's presets, so the matching sidebar preset lights up too, and a
 * second tap clears it.
 *
 * Budget only: the old occasion / care / collection chips filtered on product
 * metadata that most pieces don't carry, so they mostly emptied the grid.
 */
const BUDGETS: Array<{ label: string; range: [number, number] }> = [
  { label: "Under ₹1,000", range: [500, 1000] },
  { label: "₹1,000 – ₹3,000", range: [1000, 3000] },
  { label: "₹3,000 – ₹5,000", range: [3000, 5000] },
  { label: "₹5,000 – ₹10,000", range: [5000, 10000] },
]

type ActiveFilters = Record<string, string[] | [number, number]>

export default function QuickChips({
  filters,
  onChange,
}: {
  filters: ActiveFilters
  onChange: (filters: ActiveFilters) => void
}) {
  const current = filters.price as [number, number] | undefined
  const isActive = (r: [number, number]) =>
    !!current && current[0] === r[0] && current[1] === r[1]

  const toggle = (r: [number, number]) => {
    const next = { ...filters }
    if (isActive(r)) delete next.price
    else next.price = r
    onChange(next)
  }

  return (
    <div className="mb-6 flex flex-col gap-3 small:flex-row small:items-center small:gap-5">
      <p className="flex shrink-0 items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-gold-dark)]">
        <span className="h-px w-8 bg-[var(--color-gold)]" aria-hidden />
        Shop by budget
      </p>
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 small:pb-0">
        {BUDGETS.map((b) => {
          const active = isActive(b.range)
          return (
            <button
              key={b.label}
              type="button"
              onClick={() => toggle(b.range)}
              aria-pressed={active}
              className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[0.8125rem] font-medium transition-all duration-200 ${
                active
                  ? "border-[var(--color-plum)] bg-[var(--color-plum)] text-white"
                  : "border-[#e6dcd3] bg-white text-[var(--color-text-secondary)] hover:border-[var(--color-gold)] hover:bg-[#D4AF37]/10 hover:text-[var(--color-plum)]"
              }`}
            >
              {b.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
