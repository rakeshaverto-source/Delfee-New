import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import type { PromoBanner } from "../promo-banners"
import Heading from "./heading"

const DEFAULTS: PromoBanner[] = [
  {
    image_url: "/images/promo-banner_most-gifted.png",
    title: "Most Gifted",
    subtitle: "Pieces people come back for",
    cta_label: "Explore",
    cta_href: "/store",
  },
  {
    image_url: "/images/promo-banner_bestsellers.png",
    title: "Bestsellers",
    subtitle: "Most loved silver picks",
    cta_label: "Shop now",
    cta_href: "/store",
  },
  {
    image_url: "/images/promo-banner_new-arrivals.png",
    title: "Fresh Drops",
    subtitle: "New designs every week",
    cta_label: "See what's new",
    cta_href: "/store",
  },
]

/** Three curated edits (CMS promo banners) as a staggered editorial row. */
export default function EditsV2({ banners }: { banners?: PromoBanner[] | null }) {
  const items = (banners && banners.length >= 3 ? banners : DEFAULTS).slice(0, 3)

  const card = (b: PromoBanner, idx: number) => (
    <LocalizedClientLink key={b.title} href={b.cta_href || "/store"} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[var(--color-bg-secondary)]">
        <Image
          src={b.image_url || DEFAULTS[idx].image_url!}
          alt={b.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
      </div>
      <div className="mt-6 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-[2rem] leading-none text-[var(--color-plum-deep)]">
            {b.title}
          </h3>
          {b.subtitle && (
            <p className="mt-2 text-[0.9375rem] text-[var(--color-text-muted)]">{b.subtitle}</p>
          )}
        </div>
        <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-plum-deep)] text-[var(--color-plum-deep)] transition-all duration-300 group-hover:bg-[var(--color-plum-deep)] group-hover:text-white group-hover:-rotate-45">
          →
        </span>
      </div>
    </LocalizedClientLink>
  )

  // On tablet+ the heading sits in the middle column, between the two side
  // cards, with the middle card dropping in beneath it. On phones it leads.
  const heading = <Heading eyebrow="Curated" title="The" italic="edits" center />

  return (
    <section className="bg-white py-20 small:py-28">
      <div className="page-container">
        <div className="tablet:hidden">{heading}</div>
        <div className="grid grid-cols-1 tablet:grid-cols-3 gap-10 tablet:gap-6 small:gap-10">
          <div className="tablet:mt-10 small:mt-11">{card(items[0], 0)}</div>
          <div>
            <div className="hidden tablet:block [&>div]:mb-6 small:[&>div]:mb-8">{heading}</div>
            {card(items[1], 1)}
          </div>
          <div className="tablet:mt-10 small:mt-11">{card(items[2], 2)}</div>
        </div>
      </div>
    </section>
  )
}
