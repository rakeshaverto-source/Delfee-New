import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const OCCASIONS = [
  { name: "Wedding", tag: "bridal", line: "Bridal sets & more", image: "/images/shop-by-occasion_wedding.png" },
  { name: "Birthday", tag: "birthday", line: "Gifts they'll love", image: "/images/shop-by-occasion_birthday.png" },
  { name: "Anniversary", tag: "anniversary", line: "Celebrate your story", image: "/images/shop-by-occasion_anniversay.png" },
  { name: "Everyday", tag: "everyday", line: "Light & easy to wear", image: "/images/shop-by-occasion_everyday.png" },
  { name: "Gifting", tag: "gifting", line: "Ready to gift", image: "/images/shop-by-occasion_gifting.png" },
  { name: "Festive", tag: "festive", line: "Shine this season", image: "/images/shop-by-occasion_festive.png" },
]

/** Photo cards in the images own 4:3 shape, so nothing important is cropped. */
export default function OccasionsV2() {
  return (
    <section className="bg-white py-16 small:py-24 overflow-hidden">
      <div className="page-container">
        <div className="mb-10 small:mb-14 text-center">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-gold-dark)]">
            Find the Perfect Piece
          </p>
          <h2 className="mt-3 font-display font-medium text-[2.5rem] small:text-[3.25rem] leading-none text-[var(--color-plum-deep)]">
            Shop by Occasion
          </h2>
          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#D4AF37]/60" />
            <span className="text-[var(--color-gold)] text-[0.75rem]">✦</span>
            <span className="h-px w-10 bg-[#D4AF37]/60" />
          </div>
        </div>

        <div className="grid grid-cols-2 small:grid-cols-3 gap-3 small:gap-6">
          {OCCASIONS.map((o) => (
            <LocalizedClientLink
              key={o.name}
              href={`/store?tag=${o.tag}`}
              className="group relative block aspect-[4/5] overflow-hidden rounded-2xl xsmall:aspect-[4/3] small:rounded-[1.25rem] bg-[var(--color-plum-deep)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-22px_rgba(67,24,48,0.6)]"
            >
              <Image
                src={o.image}
                alt={o.name}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c0a14]/85 via-[#1c0a14]/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-3.5 xsmall:p-5 small:p-6 text-white">
                <div>
                  <p className="font-display text-[1.375rem] xsmall:text-[1.75rem] small:text-[2rem] leading-none">{o.name}</p>
                  <p className="mt-1 text-[0.75rem] text-white/75 xsmall:mt-1.5 xsmall:text-[0.875rem]">{o.line}</p>
                </div>
                <span className="hidden xsmall:flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/50 transition-colors group-hover:bg-[var(--color-gold)] group-hover:border-[var(--color-gold)] group-hover:text-[var(--color-plum-deep)]">
                  →
                </span>
              </div>
            </LocalizedClientLink>
          ))}
        </div>
      </div>
    </section>
  )
}
