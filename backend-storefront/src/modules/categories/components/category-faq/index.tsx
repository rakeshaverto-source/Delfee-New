import FaqAccordion, { type FaqItem } from "@modules/content/components/faq-accordion"
import { CATEGORY_FAQS } from "./faq-data"

export default function CategoryFaq({
  categoryHandle,
  categoryName,
  faqs,
}: {
  categoryHandle: string
  categoryName: string
  faqs?: FaqItem[]
}) {
  // FAQs set on the category in the admin (metadata.faqs) win; otherwise the
  // curated set for this handle. A category with neither renders nothing at all
  // — only Rings, Bracelets and Rakhis have FAQs, and there is deliberately no
  // generic fallback padding out the rest.
  const items = faqs && faqs.length > 0 ? faqs : CATEGORY_FAQS[categoryHandle] || []

  if (!items.length) {
    return null
  }

  return (
    <div className="max-w-[820px] mx-auto py-10 small:py-12">
      <div className="mb-7 text-center">
        <p className="flex items-center justify-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-gold-dark)]">
          <span className="h-px w-8 bg-[var(--color-gold)]" aria-hidden />
          Good to know
          <span className="h-px w-8 bg-[var(--color-gold)]" aria-hidden />
        </p>
        <h2 className="mt-2 font-display text-[2rem] leading-tight text-[var(--color-plum-deep)] small:text-[2.5rem]">
          {categoryName} <em className="italic text-[var(--color-plum)]">FAQs</em>
        </h2>
      </div>
      <FaqAccordion items={items} startOpen={null} />
    </div>
  )
}
