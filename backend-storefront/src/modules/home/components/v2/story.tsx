import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { BRAND } from "@lib/constants.brand"

/**
 * Our Story, told as the journey of one piece: made at the bench, checked and
 * boxed, then worn. Each step's claim matches what the site already promises
 * (handcrafted 925 silver; "checked, packed and tracked with care").
 */
const JOURNEY = [
  {
    step: "01",
    title: "Handcrafted",
    text: "Shaped by skilled artisans in 925 sterling silver",
    image: "/images/heritage-artisan.png",
    alt: "An artisan setting a stone in a silver ring",
    position: "object-center",
  },
  {
    step: "02",
    title: "Checked & Packed",
    text: "Every piece checked, then boxed with care",
    image: "/images/promo-grid_personalized_gifts.png",
    alt: "A silver pendant in a Delfee gift box",
    position: "object-[30%_50%]",
  },
  {
    step: "03",
    title: "Yours to Keep",
    text: "Simple designs to wear every day, for years",
    image: "/images/hero-signature-silver.png",
    alt: "Silver rings and a bracelet, worn",
    position: "object-[45%_50%]",
  },
]

export default function StoryV2() {
  return (
    <section className="bg-[var(--color-bg-primary)] py-16 small:py-24 overflow-hidden">
      <div className="page-container">
        {/* Header */}
        <div className="mx-auto max-w-[760px] text-center">
          <p className="inline-flex items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-gold-dark)]">
            <span className="h-px w-8 bg-[#D4AF37]/60" />
            Our Story
            <span className="h-px w-8 bg-[#D4AF37]/60" />
          </p>
          <h2 className="mt-4 font-display font-medium text-[2.5rem] small:text-[3.75rem] leading-[1.02] text-[var(--color-plum-deep)]">
            Made by Hand, <em className="font-normal text-[var(--color-gold-dark)]">Made to Last</em>
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-[1rem] small:text-[1.0625rem] leading-relaxed text-[var(--color-text-secondary)]">
            Every {BRAND.name} piece takes the same journey — from an
            artisan&apos;s bench, to a box packed with care, to you.
          </p>
        </div>

        {/* The journey */}
        <ol className="relative mt-12 small:mt-16 grid grid-cols-1 xsmall:grid-cols-3 gap-10 xsmall:gap-5 small:gap-10">
          {/* Dotted gold thread joining the steps (desktop) */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-[16%] right-[16%] top-[42%] hidden xsmall:block border-t-[1.5px] border-dashed border-[#D4AF37]/60"
          />

          {JOURNEY.map((j, i) => (
            <li
              key={j.step}
              className={`relative text-center ${i === 1 ? "xsmall:-translate-y-8" : "xsmall:translate-y-4"}`}
            >
              <div className="relative mx-auto max-w-[210px] xsmall:max-w-[340px]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-2xl border-[6px] border-white shadow-[0_28px_56px_-30px_rgba(67,24,48,0.55)]">
                  <Image
                    src={j.image}
                    alt={j.alt}
                    fill
                    sizes="(max-width: 512px) 90vw, 33vw"
                    className={`object-cover ${j.position}`}
                  />
                </div>
                {/* Step medallion */}
                <span className="absolute -bottom-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[var(--color-plum-deep)] font-display text-[1.125rem] text-[var(--color-gold-light)] shadow-[0_8px_18px_-8px_rgba(67,24,48,0.7)]">
                  {j.step}
                </span>
              </div>

              <h3 className="mt-10 font-display text-[1.625rem] small:text-[1.875rem] leading-none text-[var(--color-plum-deep)]">
                {j.title}
              </h3>
              <p className="mx-auto mt-2 max-w-[300px] text-balance text-[0.875rem] leading-snug text-[var(--color-text-secondary)]">
                {j.text}
              </p>
            </li>
          ))}
        </ol>

        {/* Actions */}
        <div className="mt-14 small:mt-16 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <LocalizedClientLink
            href="/store"
            className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-plum-deep)] px-7 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-white hover:bg-[var(--color-plum)] transition-colors"
          >
            Shop the Collection
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </LocalizedClientLink>
          <LocalizedClientLink
            href="/about"
            className="border-b border-[#D4AF37]/60 pb-0.5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-plum-deep)] hover:border-[var(--color-plum-deep)] transition-colors"
          >
            Read Our Story
          </LocalizedClientLink>
        </div>
      </div>
    </section>
  )
}
