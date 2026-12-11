"use client"

import { ShieldCheck, Gem, Lock, Award } from "lucide-react"
import { motion } from "framer-motion"

const badges = [
  { icon: ShieldCheck, label: "925 Certified Silver" },
  { icon: Gem, label: "Handcrafted Detail" },
  { icon: Lock, label: "Secure Payments" },
  { icon: Award, label: "Quality Assured" },
]

export default function TrustBadges() {
  return (
    <div
      className="flex items-center justify-center gap-6 small:gap-10 py-5 mt-10 overflow-x-auto no-scrollbar"
      style={{
        // Full-bleed band without widening the page. The old -50vw margins
        // counted the scrollbar too and pushed the page 8px sideways. A
        // border-image outset paints past the box but is never scrollable.
        borderImage:
          "linear-gradient(to bottom, var(--color-border) 0 1px, var(--color-bg-secondary) 1px calc(100% - 1px), var(--color-border) calc(100% - 1px)) fill 0 / / 0 100vmax",
      }}
    >
      {badges.map(({ icon: Icon, label }, i) => (
        <motion.div
          key={label}
          className="flex items-center gap-2 flex-shrink-0 cursor-default"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
          whileHover={{ y: -2 }}
        >
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center"
            style={{ background: "var(--color-lavender)" }}
          >
            <Icon size={14} strokeWidth={1.5} style={{ color: "var(--color-plum)" }} />
          </div>
          <span className="text-[0.75rem] font-medium whitespace-nowrap" style={{ color: "var(--color-text-secondary)" }}>
            {label}
          </span>
        </motion.div>
      ))}
    </div>
  )
}
