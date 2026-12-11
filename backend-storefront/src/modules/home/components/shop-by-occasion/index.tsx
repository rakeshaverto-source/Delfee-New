import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import SectionHeading from "../section-heading"

const OCCASIONS = [
  { name: "Wedding", slug: "wedding", image: "/images/shop-by-occasion_wedding.png" },
  { name: "Birthday", slug: "birthday", image: "/images/shop-by-occasion_birthday.png" },
  { name: "Anniversary", slug: "anniversary", image: "/images/shop-by-occasion_anniversay.png" },
  { name: "Everyday", slug: "everyday", image: "/images/shop-by-occasion_everyday.png" },
  { name: "Gifting", slug: "gifting", image: "/images/shop-by-occasion_gifting.png" },
  { name: "Festive", slug: "festive", image: "/images/shop-by-occasion_festive.png" },
]

export default function ShopByOccasion() {
  return (
    <section className="bg-white py-14 small:py-20">
      <div className="page-container">
        <SectionHeading eyebrow="Find the Perfect Piece" title="Shop by Occasion" />

        {/* Grid */}
        <div className="grid grid-cols-2 xsmall:grid-cols-3 small:grid-cols-6 gap-4 small:gap-6">
          {OCCASIONS.map((occasion) => (
            <LocalizedClientLink
              key={occasion.slug}
              href="/store"
              className="group relative rounded-xl overflow-hidden aspect-[3/4] cursor-pointer"
            >
              <Image
                src={occasion.image}
                alt={occasion.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                sizes="(max-width: 512px) 50vw, (max-width: 1024px) 33vw, 16vw"
              />
              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              {/* Occasion name */}
              <span className="absolute bottom-4 left-0 right-0 text-center text-white font-wittgenstein text-base small:text-lg tracking-wide">
                {occasion.name}
              </span>
            </LocalizedClientLink>
          ))}
        </div>
      </div>
    </section>
  )
}
