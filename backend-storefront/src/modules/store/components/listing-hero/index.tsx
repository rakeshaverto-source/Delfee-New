import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

/**
 * Plum banner at the top of /store, category and collection pages. Matches
 * the homepage look: gold eyebrow, Cormorant heading with a gold italic word.
 *
 * Text and photo sit side by side inside the page container, so the banner
 * reads as one composition rather than text on one edge and a photo on the other.
 */

// Same promises as the footer, each backed by a policy page.
const PROMISES = ["Free shipping above ₹5,000", "7-day easy returns", "Tracked delivery"]

export default function ListingHero({
  title,
  tagline,
  productCount,
  eyebrow,
  crumb,
  image,
}: {
  title: string
  tagline?: string
  productCount?: number
  eyebrow?: string
  /** Breadcrumb label after Home; defaults to the title. */
  crumb?: string
  /** Optional photo shown as an arch beside the text (desktop only). */
  image?: string
}) {
  const words = title.trim().split(" ")
  // One word: the whole word is the gold italic accent. Otherwise the last one.
  const accent = words.pop() as string
  const lead = words.join(" ")

  return (
    <section className="relative w-full overflow-hidden bg-[var(--color-plum-deep)] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 120% at 75% 10%, rgba(212,175,55,0.20) 0%, transparent 60%), radial-gradient(50% 90% at 0% 100%, rgba(93,46,70,0.9) 0%, transparent 70%)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[2px] border border-[#D4AF37]/20 small:inset-4" />

      <div className="content-container relative z-10">
        <div
          className={`grid items-end gap-10 ${
            image ? "medium:grid-cols-[minmax(0,1fr)_auto] medium:gap-16" : ""
          }`}
        >
          {/* Text */}
          <div className="py-10 small:py-14">
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-[0.75rem] text-white/55">
              <LocalizedClientLink href="/" className="transition-colors hover:text-[var(--color-gold-light)]">
                Home
              </LocalizedClientLink>
              <span aria-hidden>/</span>
              <span className="text-white/80">{crumb || title}</span>
            </nav>

            {eyebrow && (
              <p className="mb-3 flex items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-gold-light)]">
                <span className="h-px w-8 bg-[var(--color-gold)]" aria-hidden />
                {eyebrow}
              </p>
            )}

            <h1 className="font-display text-[2.75rem] leading-[1.02] small:text-[4rem]">
              {lead && <>{lead} </>}
              <em className="italic text-[var(--color-gold-light)]">{accent}</em>
            </h1>

            {tagline && (
              <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-white/75">{tagline}</p>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              {typeof productCount === "number" && productCount > 0 && (
                <span className="rounded-full border border-[#D4AF37]/45 bg-white/5 px-4 py-2 text-[0.8125rem] font-medium text-white/90">
                  <span className="font-semibold text-[var(--color-gold-light)]">{productCount}</span>{" "}
                  piece{productCount !== 1 ? "s" : ""} in 925 silver
                </span>
              )}
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8125rem] text-white/65">
                {PROMISES.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-gold-light)]" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Photo: an arch rising from the bottom edge, with a gold frame
              offset behind it like the homepage "Gift for" cards. */}
          {image && (
            <div aria-hidden className="relative hidden h-[19rem] w-[16rem] self-end medium:block">
              <div className="absolute inset-0 translate-x-3 -translate-y-3 rounded-t-full border border-[#D4AF37]/60" />
              <div className="relative h-full w-full overflow-hidden rounded-t-full">
                <Image src={image} alt="" fill sizes="256px" className="object-cover" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-[#431830]/40 to-transparent" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
