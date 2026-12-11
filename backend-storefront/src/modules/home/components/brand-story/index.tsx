import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { BRAND } from "@lib/constants.brand"

export default function BrandStory() {
  return (
    <section className="py-14 small:py-20 overflow-hidden">
      <div className="page-container grid grid-cols-1 tablet:grid-cols-2 gap-10 small:gap-16 items-center">
        {/* Left — Image */}
        <div className="relative">
          <Image
            src="/images/heritage-artisan.png"
            alt="Artisan crafting jewellery"
            width={600}
            height={700}
            className="w-full h-[340px] small:h-[520px] object-cover rounded-xl"
          />
        </div>

        {/* Right — Text */}
        <div className="flex flex-col gap-5 max-w-[520px]">
          <span className="text-[0.6875rem] font-semibold tracking-[0.22em] uppercase text-[var(--color-gold-dark)]">
            Our Heritage
          </span>
          <h2 className="font-wittgenstein text-[1.875rem] small:text-[2.5rem] leading-tight text-[var(--color-plum)]">
            Crafting Tomorrow&apos;s Heirlooms Today
          </h2>
          <p className="text-base text-[var(--color-text-secondary)] leading-relaxed">
            At {BRAND.name}, we believe that jewellery is more than just an
            ornament; it&apos;s a piece of history, a vessel for memories, and a
            testament to the skill of the human hand. Each piece in our
            collection is born from a collaboration between master artisans and
            visionary designers.
          </p>
          <p className="font-wittgenstein text-lg text-[var(--color-plum)] italic border-l-2 border-[var(--color-gold)] pl-5 py-1">
            &ldquo;We don&apos;t just sell silver; we curate timeless elegance
            that tells your unique story.&rdquo;
          </p>
          <div className="mt-4">
            <LocalizedClientLink
              href="/about"
              className="font-semibold text-[var(--color-plum)] hover:text-[var(--color-gold)] transition-colors flex items-center gap-2 group"
            >
              Discover Our Journey
              <span className="inline-block group-hover:translate-x-1 transition-transform">
                &rarr;
              </span>
            </LocalizedClientLink>
          </div>
        </div>
      </div>
    </section>
  )
}
