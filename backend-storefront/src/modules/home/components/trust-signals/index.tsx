import {
  HandMetal,
  Truck,
  ShieldCheck,
  Gem,
  Award,
  Sparkles,
  Heart,
  BadgeCheck,
  Package,
  RefreshCw,
  type LucideIcon,
} from "lucide-react"

export type ExperienceFeature = {
  title: string
  description?: string | null
  icon_name?: string | null
}

const ICON_MAP: Record<string, LucideIcon> = {
  HandMetal,
  Truck,
  ShieldCheck,
  Gem,
  Award,
  Sparkles,
  Heart,
  BadgeCheck,
  Package,
  RefreshCw,
}

const DEFAULT_SIGNALS: ExperienceFeature[] = [
  {
    icon_name: "HandMetal",
    title: "Handcrafted in India",
    description:
      "Every piece is meticulously crafted by skilled Indian artisans preserving century old techniques.",
  },
  // Replaces the previous "Free Shipping" and "Easy Returns" badges, both of
  // which overstated the actual policies: shipping is only free above ₹5,000
  // (see shipping-policy), and the return window is 7 days, not 15 (see
  // returns-and-exchange). These two make no promise the store doesn't keep —
  // the purity claim mirrors the Authenticity page, and every Shiprocket
  // fulfilment carries an AWB that /track-order can look up.
  {
    icon_name: "Gem",
    title: "925 Sterling Silver",
    description:
      "Every piece is 92.5% pure sterling silver, alloyed for strength, the international standard for fine silver.",
  },
  {
    icon_name: "Truck",
    // Worded with the threshold so it matches the shipping policy exactly.
    title: "Free Shipping over ₹5,000",
    description: "On every order above ₹5,000, anywhere in India.",
  },
  {
    icon_name: "Package",
    title: "Tracked Delivery",
    description:
      "Orders ship with a tracking number, so you can follow your parcel from dispatch to your door.",
  },
]

export default function TrustSignals({
  features,
}: {
  features?: ExperienceFeature[] | null
}) {
  const signals = features && features.length ? features : DEFAULT_SIGNALS

  return (
    // Slim strip directly under the hero: the reassurances a first-time buyer
    // looks for, before they scroll. Titles only — descriptions stay in the
    // data (CMS) for screen readers via title attribute.
    <section className="bg-[var(--color-bg-primary)] border-b border-[var(--color-border)]">
      <div className="page-container grid grid-cols-2 small:grid-cols-4 gap-y-4 py-4 small:py-5">
        {signals.slice(0, 4).map((signal, i) => {
          const Icon = ICON_MAP[signal.icon_name || ""] || ShieldCheck
          return (
            <div
              key={signal.title}
              title={signal.description || undefined}
              className={`flex items-center justify-center gap-2.5 px-2 ${
                i > 0 ? "small:border-l small:border-[var(--color-border)]" : ""
              }`}
            >
              <Icon
                className="w-5 h-5 shrink-0 text-[var(--color-gold-dark)]"
                strokeWidth={1.5}
              />
              <span className="text-[0.75rem] small:text-[0.8125rem] font-medium tracking-wide text-[var(--color-plum)]">
                {signal.title}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
