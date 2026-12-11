import type { ExperienceFeature } from "../trust-signals"

// Same claims as the old trust strip — each one matches a store policy
// (shipping threshold, purity, tracked Shiprocket AWB).
const DEFAULTS = [
  "925 Sterling Silver",
  "Handcrafted in India",
  "Free Shipping over ₹5,000",
  "Tracked Delivery",
  "7-Day Easy Returns",
]

export default function Marquee({
  features,
}: {
  features?: ExperienceFeature[] | null
}) {
  const items =
    features && features.length ? features.map((f) => f.title) : DEFAULTS
  // Two copies side by side; the track slides by exactly one copy (-50%).
  const row = [...items, ...items, ...items]

  return (
    <div className="bg-[var(--color-plum-deep)] text-white/90 overflow-hidden border-t border-white/10">
      <div className="flex w-max animate-marquee motion-reduce:animate-none py-3.5">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
            {row.map((t, idx) => (
              <li
                key={`${copy}-${idx}`}
                className="flex items-center gap-6 pr-6 text-[0.75rem] font-medium uppercase tracking-[0.24em] whitespace-nowrap"
              >
                {t}
                <span className="text-[var(--color-gold)]" aria-hidden>
                  ✦
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
