"use client"

import { motion, useReducedMotion } from "framer-motion"
import { ReactNode } from "react"

/**
 * Soft fade-up as a section scrolls into view. Runs once, and is skipped
 * entirely for visitors who ask the OS for reduced motion.
 */
export default function Reveal({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  if (reduce) return <>{children}</>

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
