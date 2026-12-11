import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { getTagByValue } from "@lib/data/tags"
import { listProducts } from "@lib/data/products"

/**
 * "Who are you shopping for?" — one card per relationship, each opening the
 * store filtered by a product tag of the same name (/store?tag=wife).
 *
 * To fill a card, tag products in the admin with its `tag` value. Once a tag
 * has products, the card shows the newest tagged product's photo; until then
 * it falls back to the lifestyle image below (and the store link shows the
 * full catalogue, since an unknown tag doesn't filter).
 */
const RECIPIENTS = [
  { tag: "mother", name: "Mother", line: "For her blessings", fallback: "/images/shop-by-gender_for-her.png" },
  { tag: "wife", name: "Wife", line: "For your forever", fallback: "/images/shop-by-occasion_anniversay.png" },
  { tag: "girlfriend", name: "Girlfriend", line: "For the one you adore", fallback: "/images/coming-soon_1.png" },
  { tag: "sister", name: "Sister", line: "For your partner in crime", fallback: "/images/promo-grid_personalized_gifts.png" },
  { tag: "daughter", name: "Daughter", line: "For your little princess", fallback: "/images/promo-grid_daily-wear-silver.png" },
  { tag: "friend", name: "Best Friend", line: "For your forever bestie", fallback: "/images/shop-by-occasion_birthday.png" },
]

async function coverFor(tag: string, countryCode: string): Promise<string | null> {
  try {
    const tagId = await getTagByValue(tag)
    if (!tagId) return null
    const { response } = await listProducts({
      countryCode,
      queryParams: { limit: 1, tag_id: [tagId], order: "-created_at", fields: "thumbnail" } as any,
    })
    return response.products[0]?.thumbnail || null
  } catch {
    return null
  }
}

export default async function GiftForV2({ countryCode }: { countryCode: string }) {
  const covers = await Promise.all(RECIPIENTS.map((r) => coverFor(r.tag, countryCode)))

  return (
    <section className="bg-[var(--color-bg-primary)] py-16 small:py-24 overflow-hidden">
      <div className="page-container">
        <div className="mb-10 small:mb-14 text-center">
          <p className="inline-flex items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-gold-dark)]">
            <span className="h-px w-8 bg-[#D4AF37]/60" />
            Who are you shopping for?
            <span className="h-px w-8 bg-[#D4AF37]/60" />
          </p>
          <h2 className="mt-4 font-display font-medium text-[2.5rem] small:text-[3.5rem] leading-none text-[var(--color-plum-deep)]">
            A Gift for Every <em className="font-normal text-[var(--color-gold-dark)]">Her</em>
          </h2>
          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#D4AF37]/60" />
            <span className="text-[0.75rem] text-[var(--color-gold)]">♡</span>
            <span className="h-px w-10 bg-[#D4AF37]/60" />
          </div>
          <p className="mx-auto mt-5 max-w-[560px] text-[1rem] small:text-[1.0625rem] leading-relaxed text-[var(--color-text-secondary)]">
            Tell us who it&apos;s for, and we&apos;ll help you find something she&apos;ll{" "}
            <em className="font-display text-[1.25rem] not-italic text-[var(--color-plum)]">treasure</em>.
          </p>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[0.75rem] font-medium text-[var(--color-plum)]">
            {["Gift ideas for each one", "Shop by your budget", "Free shipping above ₹5,000"].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5">
                <span className="text-[0.625rem] text-[var(--color-gold)]">✦</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Swipe row on mobile, six across on desktop */}
        <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden small:mx-0 small:grid small:grid-cols-6 small:gap-6 small:overflow-visible small:px-0">
          {RECIPIENTS.map((r, i) => (
            <li key={r.tag} className="w-[46%] shrink-0 snap-start xsmall:w-[31%] small:w-auto">
              <LocalizedClientLink href={`/store?tag=${r.tag}`} className="group block text-center">
                {/* Arched photo with a fine inner frame, echoing Our Story */}
                <div className="relative transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                  <span className="absolute inset-0 translate-y-2 rounded-t-full rounded-b-2xl bg-[#D4AF37]/15 transition-colors duration-500 group-hover:bg-[#D4AF37]/35" />
                  <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-2xl bg-[var(--color-plum-deep)] shadow-[0_18px_36px_-24px_rgba(67,24,48,0.55)]">
                    <Image
                      src={covers[i] || r.fallback}
                      alt={`Jewellery gifts for ${r.name}`}
                      fill
                      sizes="(max-width: 1024px) 46vw, 16vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#431830]/35 via-transparent to-transparent" />
                    <span className="pointer-events-none absolute inset-2 rounded-t-full rounded-b-xl border border-white/50 transition-colors duration-500 group-hover:border-[var(--color-gold-light)]" />
                  </div>
                </div>

                <p className="mt-5 text-[0.625rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-gold-dark)]">
                  Gifts for
                </p>
                <p className="mt-1 font-display text-[1.625rem] small:text-[1.75rem] leading-none text-[var(--color-plum-deep)]">
                  {r.name}
                </p>
                <p className="mt-1.5 truncate text-[0.8125rem] text-[var(--color-text-secondary)]">{r.line}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-plum)] transition-colors group-hover:border-[var(--color-gold)] group-hover:text-[var(--color-gold-dark)]">
                  Shop now
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </LocalizedClientLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
