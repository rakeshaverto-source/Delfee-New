import { Star } from "lucide-react"
import SectionHeading from "../section-heading"

export type Review = {
  name: string
  rating: number
  ratingCount: number | null
  text: string
  product: string
  productImage: string
  location: string
  date: string
}

const DEFAULT_REVIEWS = [
  {
    text: "The craftsmanship of the Celestial Studs is incredible. They sparkle even in low light and have become my daily staple. Packaging was also very premium!",
    name: "Ananya Sharma",
  },
  {
    text: "I bought the Mandala Cuff for my mother's birthday. She absolutely loved the intricate details. Truly a timeless piece of Indian heritage.",
    name: "Rohan Mehra",
  },
  {
    text: "Their modern interpretation of traditional motifs is what keeps me coming back. Excellent customer service too.",
    name: "Priya Kapoor",
  },
]

export default function Testimonials({ reviews }: { reviews?: Review[] | null }) {
  const items = (reviews && reviews.length ? reviews : DEFAULT_REVIEWS).map(
    (r) => ({
      text: r.text,
      name: r.name,
      initial: r.name.charAt(0).toUpperCase(),
    })
  )

  return (
    <section className="bg-white py-14 small:py-20">
      <div className="page-container">
        <SectionHeading eyebrow="Love Letters" title="What Our Customers Say" />

        {/* Cards */}
        <div className="grid grid-cols-1 small:grid-cols-3 gap-5 small:gap-6">
          {items.map((review) => (
            <div
              key={review.name}
              className="p-7 small:p-8 rounded-xl bg-[var(--color-bg-primary)] border border-[var(--color-border)]"
            >
              {/* Stars */}
              <div className="flex gap-1 text-[var(--color-gold)] mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>

              <p className="text-[var(--color-text-primary)] mb-6 leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-white border border-[rgba(212,175,55,0.5)] rounded-full flex items-center justify-center font-wittgenstein text-lg text-[var(--color-plum)]">
                  {review.initial}
                </div>
                <div>
                  <p className="font-semibold text-[var(--color-plum)]">
                    {review.name}
                  </p>
                  <p className="text-[0.625rem] text-[var(--color-text-muted)] uppercase tracking-[0.15em]">
                    Verified Buyer
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
