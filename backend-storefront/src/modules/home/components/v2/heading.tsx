import LocalizedClientLink from "@modules/common/components/localized-client-link"

/** Editorial section heading: index number, eyebrow, display-serif title. */
export default function Heading({
  index,
  eyebrow,
  title,
  italic,
  action,
  light,
  center,
}: {
  index?: string
  eyebrow: string
  title: string
  italic?: string
  action?: { label: string; href: string }
  light?: boolean
  center?: boolean
}) {
  const muted = light ? "text-white/60" : "text-[var(--color-text-muted)]"
  return (
    <div
      className={`mb-10 small:mb-14 flex gap-6 ${
        center
          ? "flex-col items-center text-center"
          : "flex-col small:flex-row small:items-end small:justify-between"
      }`}
    >
      <div>
        <p
          className={`flex items-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.3em] ${
            center ? "justify-center" : ""
          } ${muted}`}
        >
          {index && (
            <span className="font-display text-[0.9375rem] tracking-normal text-[var(--color-gold-dark)]">
              {index}
            </span>
          )}
          <span className="h-px w-8 bg-[var(--color-gold)]" />
          {eyebrow}
        </p>
        <h2
          className={`mt-4 font-display font-medium leading-[1] text-[2.5rem] small:text-[3.5rem] ${
            light ? "text-white" : "text-[var(--color-plum-deep)]"
          }`}
        >
          {title}
          {italic && (
            <>
              {" "}
              <em className="font-normal text-[var(--color-gold-dark)]">
                {italic}
              </em>
            </>
          )}
        </h2>
      </div>
      {action && (
        <LocalizedClientLink
          href={action.href}
          className={`group inline-flex shrink-0 items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] ${
            light ? "text-white" : "text-[var(--color-plum-deep)]"
          }`}
        >
          {action.label}
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-current transition-colors group-hover:bg-[var(--color-plum-deep)] group-hover:text-white group-hover:border-[var(--color-plum-deep)]">
            →
          </span>
        </LocalizedClientLink>
      )}
    </div>
  )
}
