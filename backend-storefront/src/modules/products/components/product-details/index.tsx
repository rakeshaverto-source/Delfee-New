"use client"

import { useEffect, useRef, useState } from "react"
import { HttpTypes } from "@medusajs/types"
import { motion, useInView } from "framer-motion"
import { ChevronDown, ChevronUp } from "lucide-react"
import { isHtml, sanitizeHtml } from "@lib/util/html"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type Props = {
  product: HttpTypes.StoreProduct
  /** Narrow-column layout: stacked cards (description, at a glance) for the
      buy-box column, without the promise grid the buy box already shows. */
  compact?: boolean
}

const DESCRIPTION_FALLBACK =
  "A beautifully handcrafted piece of jewellery designed to be treasured for a lifetime. Each detail is meticulously finished by our master silversmiths."

// Rich-text styling for admin-written descriptions: serif headings in plum,
// gold dots for list items, generous line height.
const PROSE =
  "text-[0.875rem] small:text-[0.9375rem] leading-[1.8] text-[var(--color-text-secondary)] " +
  "[&_a]:text-[var(--color-plum)] [&_a]:underline [&_em]:italic [&_strong]:font-semibold [&_strong]:text-[var(--color-plum-deep)] " +
  "[&_blockquote]:border-l-2 [&_blockquote]:border-[var(--color-gold)] [&_blockquote]:pl-4 [&_blockquote]:italic " +
  "[&_h2]:font-display [&_h2]:text-[1.25rem] [&_h2]:small:text-[1.375rem] [&_h2]:font-medium [&_h2]:leading-tight [&_h2]:text-[var(--color-plum-deep)] [&_h2]:mt-6 [&_h2]:mb-2.5 " +
  "[&_h3]:font-display [&_h3]:text-[1.125rem] [&_h3]:font-medium [&_h3]:text-[var(--color-plum-deep)] [&_h3]:mt-6 [&_h3]:mb-2 " +
  "[&_p]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-5 " +
  "[&_ul]:mb-5 [&_ul]:list-none [&_ul]:pl-0 [&_ul_li]:relative [&_ul_li]:pl-6 [&_ul_li]:mb-1.5 " +
  "[&_ul_li]:before:absolute [&_ul_li]:before:left-1 [&_ul_li]:before:top-[0.75em] [&_ul_li]:before:h-1.5 [&_ul_li]:before:w-1.5 [&_ul_li]:before:rounded-full [&_ul_li]:before:bg-[var(--color-gold)] [&_ul_li]:before:content-['']"

// Description with a collapse/expand ("Show more" / "Show less") toggle.
// The toggle only appears when the content is tall enough to need it.
function CollapsibleDescription({ description, collapsedPx = 360 }: { description?: string | null; collapsedPx?: number }) {
  const COLLAPSED_PX = collapsedPx
  const contentRef = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [needsToggle, setNeedsToggle] = useState(false)
  const [fullHeight, setFullHeight] = useState(0)

  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    const measure = () => {
      setFullHeight(el.scrollHeight)
      setNeedsToggle(el.scrollHeight > COLLAPSED_PX + 24)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [description])

  const collapsed = needsToggle && !expanded

  return (
    <div>
      <div
        ref={contentRef}
        className="relative overflow-hidden transition-[max-height] duration-500 ease-in-out"
        style={{ maxHeight: collapsed ? COLLAPSED_PX : fullHeight || undefined }}
      >
        {isHtml(description) ? (
          <div className={PROSE} dangerouslySetInnerHTML={{ __html: sanitizeHtml(description) }} />
        ) : (
          <p className="text-[0.875rem] small:text-[0.9375rem] leading-[1.8] text-[var(--color-text-secondary)]">
            {description || DESCRIPTION_FALLBACK}
          </p>
        )}
        {collapsed && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
        )}
      </div>

      {needsToggle && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--color-plum)]/25 px-4 py-2 text-[0.8125rem] font-semibold tracking-[0.04em] text-[var(--color-plum)] transition-colors hover:border-[var(--color-gold)] hover:bg-[#D4AF37]/10"
        >
          {expanded ? "Show less" : "Read full description"}
          {expanded ? <ChevronUp size={15} strokeWidth={2} /> : <ChevronDown size={15} strokeWidth={2} />}
        </button>
      )}
    </div>
  )
}

/** Purity read off the material, so a 999 coin never claims 92.5%. */
function purityFrom(material: string, explicit?: string) {
  if (explicit) return explicit
  if (/999/.test(material)) return "99.9% (999 fine silver)"
  if (/925|sterling/i.test(material)) return "92.5% (925 sterling)"
  return undefined
}

export default function ProductDetails({ product, compact }: Props) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })
  const meta = (product.metadata || {}) as Record<string, any>

  const material: string = (product as any).material || meta.metal || "925 Sterling Silver"
  const is999 = /999/.test(material)
  const hasSize = (product.options || []).some((o) => /size/i.test(o.title || ""))

  const specs = [
    { label: "Material", value: material },
    { label: "Purity", value: purityFrom(material, meta.purity) },
    { label: "Finish", value: meta.finish },
    { label: "Dimensions", value: meta.dimensions },
    { label: "Weight", value: meta.weight },
    { label: "Origin", value: (product as any).origin_country || "India" },
  ].filter((r): r is { label: string; value: string } => !!r.value)

  // Each promise links to the policy that backs it (same set as the footer).
  const promises = [
    is999
      ? { title: "999 Fine Silver", text: "99.9% pure silver", href: "/authenticity" }
      : { title: "925 Sterling Silver", text: "92.5% pure, every piece", href: "/authenticity" },
    { title: "Free Shipping", text: "On orders above ₹5,000", href: "/shipping-policy" },
    { title: "7-Day Returns", text: "Easy return or exchange", href: "/returns-and-exchange" },
    { title: "Tracked Delivery", text: "Live tracking, every order", href: "/track-order" },
  ]

  const glanceLinks = (
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.8125rem] font-semibold text-[var(--color-plum)]">
      {hasSize && (
        <LocalizedClientLink href="/size-guide" className="border-b border-[var(--color-gold)] pb-0.5 hover:text-[var(--color-plum-deep)]">
          Ring size guide →
        </LocalizedClientLink>
      )}
      <LocalizedClientLink href="/jewellery-care" className="border-b border-[var(--color-gold)] pb-0.5 hover:text-[var(--color-plum-deep)]">
        Jewellery care →
      </LocalizedClientLink>
    </div>
  )

  if (compact) {
    return (
      <div className="flex flex-col gap-3">
        <section className="overflow-clip rounded-2xl border border-[#ece4dc] bg-white">
          <h2 className="border-b border-[#ece4dc] bg-gradient-to-r from-[#faf3ec] to-white px-5 py-3.5 font-display text-[1.25rem] leading-none text-[var(--color-plum-deep)]">
            Product <em className="italic text-[var(--color-plum)]">Description</em>
          </h2>
          <div className="px-5 pt-4 pb-5">
            <CollapsibleDescription description={product.description} collapsedPx={150} />
          </div>
        </section>
        <section className="overflow-clip rounded-2xl border border-[#ece4dc] bg-white">
          <h2 className="border-b border-[#ece4dc] bg-gradient-to-r from-[#faf3ec] to-white px-5 py-3.5 font-display text-[1.25rem] leading-none text-[var(--color-plum-deep)]">
            At a <em className="italic text-[var(--color-plum)]">glance</em>
          </h2>
          <div className="px-5 pt-1 pb-5">
            <dl>
              {specs.map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-6 border-b border-[#efe7df] py-2.5 last:border-b-0">
                  <dt className="text-[0.8125rem] text-[var(--color-text-secondary)]">{label}</dt>
                  <dd className="text-right text-[0.8125rem] font-semibold text-[var(--color-plum-deep)]">{value}</dd>
                </div>
              ))}
            </dl>
            {glanceLinks}
          </div>
        </section>
      </div>
    )
  }

  return (
    <motion.section
      ref={ref}
      className="overflow-clip rounded-2xl border border-[#ece4dc] bg-white"
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
    >
      <div className="grid medium:grid-cols-[minmax(0,1fr)_380px]">
        {/* Story of the piece */}
        <div className="p-6 small:p-10 medium:p-12">
          <p className="flex items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-gold-dark)]">
            <span className="h-px w-8 bg-[var(--color-gold)]" aria-hidden />
            About this piece
          </p>
          <h2 className="mt-2 mb-5 font-display text-[1.75rem] leading-tight text-[var(--color-plum-deep)] small:text-[2rem]">
            The <em className="italic text-[var(--color-plum)]">Details</em>
          </h2>
          <div className="max-w-3xl">
            <CollapsibleDescription description={product.description} />
          </div>
        </div>

        {/* At a glance + promises */}
        <aside className="border-t border-[#ece4dc] bg-[#faf6f1] p-6 small:p-10 medium:border-l medium:border-t-0">
          {/* Sticky on desktop: when the description is expanded the column
              is much taller than this card, so it travels with the reader
              instead of leaving a blank cream block below it. */}
          <div className="medium:sticky medium:top-[180px]">
          <h3 className="font-display text-[1.25rem] leading-none text-[var(--color-plum-deep)]">At a glance</h3>
          <dl className="mt-5">
            {specs.map(({ label, value }) => (
              <div key={label} className="flex justify-between gap-6 border-b border-[#e6dcd3] py-3 last:border-b-0">
                <dt className="text-[0.8125rem] text-[var(--color-text-secondary)]">{label}</dt>
                <dd className="text-right text-[0.8125rem] font-semibold text-[var(--color-plum-deep)]">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.8125rem] font-semibold text-[var(--color-plum)]">
            {hasSize && (
              <LocalizedClientLink href="/size-guide" className="border-b border-[var(--color-gold)] pb-0.5 hover:text-[var(--color-plum-deep)]">
                Ring size guide →
              </LocalizedClientLink>
            )}
            <LocalizedClientLink href="/jewellery-care" className="border-b border-[var(--color-gold)] pb-0.5 hover:text-[var(--color-plum-deep)]">
              Jewellery care →
            </LocalizedClientLink>
          </div>

          <h3 className="mt-9 font-display text-[1.25rem] leading-none text-[var(--color-plum-deep)]">Our promise</h3>
          <ul className="mt-5 grid grid-cols-2 gap-3">
            {promises.map((p) => (
              <li key={p.title}>
                <LocalizedClientLink
                  href={p.href}
                  className="block h-full rounded-xl border border-[#e6dcd3] bg-white p-4 transition-colors hover:border-[var(--color-gold)]"
                >
                  <span className="mb-2 block h-px w-6 bg-[var(--color-gold)]" aria-hidden />
                  <span className="block text-[0.8125rem] font-semibold leading-snug text-[var(--color-plum-deep)]">{p.title}</span>
                  <span className="mt-1 block text-[0.75rem] leading-snug text-[var(--color-text-secondary)]">{p.text}</span>
                </LocalizedClientLink>
              </li>
            ))}
          </ul>
          </div>
        </aside>
      </div>
    </motion.section>
  )
}
