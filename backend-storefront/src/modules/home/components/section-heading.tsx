import LocalizedClientLink from "@modules/common/components/localized-client-link"

/**
 * One heading style for every homepage section: small gold eyebrow, plum
 * serif title, optional one-line subtitle. Centred by default; pass `action`
 * to get a left-aligned title with a "View all"-style link on the right.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  action?: { label: string; href: string }
}) {
  const text = (
    <div className={action ? "text-left" : "text-center"}>
      {eyebrow && (
        <p className="text-[0.6875rem] font-semibold tracking-[0.22em] uppercase text-[var(--color-gold-dark)] mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="font-wittgenstein text-[1.625rem] small:text-[2.125rem] leading-tight text-[var(--color-plum)]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-[0.9375rem] text-[var(--color-text-muted)]">
          {subtitle}
        </p>
      )}
    </div>
  )

  if (!action) {
    return <div className="mb-8 small:mb-12">{text}</div>
  }

  return (
    <div className="mb-8 small:mb-10 flex items-end justify-between gap-4">
      {text}
      <LocalizedClientLink
        href={action.href}
        className="shrink-0 text-[0.8125rem] font-semibold tracking-wide uppercase text-[var(--color-plum)] border-b border-[var(--color-gold)] pb-0.5 hover:text-[var(--color-gold-dark)] transition-colors"
      >
        {action.label}
      </LocalizedClientLink>
    </div>
  )
}
