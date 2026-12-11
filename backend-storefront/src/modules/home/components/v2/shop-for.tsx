import Image from "next/image"
import { Bebas_Neue } from "next/font/google"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { listProductsByAudience } from "@lib/data/products"
import { getProductPrice } from "@lib/util/get-product-price"
import type { Audience } from "@lib/util/sku-audience"

// Tall condensed poster face for the giant HER / HIM behind the models.
const poster = Bebas_Neue({ weight: "400", subsets: ["latin"], display: "swap" })

type Pick = { handle: string; title: string; thumbnail: string; price: string | null }
type Teaser = { count: number; from: string | null; picks: Pick[] }

/** Real numbers and the three newest pieces for one audience. */
async function teaserFor(audience: Audience, countryCode: string): Promise<Teaser | null> {
  try {
    const { response } = await listProductsByAudience({ audience, countryCode })
    const products = response.products
    if (!products.length) return null
    const label = (p: (typeof products)[number]) => {
      const cp = getProductPrice({ product: p }).cheapestPrice
      return cp ? String(cp.calculated_price).replace(/\.00(?!\d)/, "") : null
    }
    let min: { n: number; label: string } | null = null
    for (const p of products) {
      const n = getProductPrice({ product: p }).cheapestPrice?.calculated_price_number
      if (typeof n === "number" && n > 0 && (!min || n < min.n)) min = { n, label: label(p)! }
    }
    const picks = [...products]
      .filter((p) => !!p.thumbnail && !!p.handle)
      .sort((a, b) => +new Date(b.created_at || 0) - +new Date(a.created_at || 0))
      .slice(0, 3)
      .map((p) => ({ handle: p.handle!, title: p.title || "", thumbnail: p.thumbnail!, price: label(p) }))
    return { count: products.length, from: min?.label ?? null, picks }
  } catch {
    // Never let the teaser take the homepage down.
    return null
  }
}

/**
 * "Her / Him" as two magazine covers side by side.
 *
 * Each panel is a full-colour cover: a giant serif word sits behind the
 * model, whose head comes in front of the letters. The bottom carries the
 * edit name, a CTA into the store's audience view (/store?for=women|men) and
 * the three newest real pieces with prices. On desktop, hovering a panel
 * widens it. Her cover is deep plum, his is warm sand, and the two models
 * turn toward each other across the seam.
 */
const PANELS = [
  {
    key: "women",
    href: "/store?for=women",
    word: "Her",
    edit: "The Women's Edit",
    cta: "Shop Women",
    // Cut out from public/images/Model.png: silver set, already turned
    // toward his cover, so no mirroring.
    image: "/images/home/shop-women-silver.png",
    alt: "Woman wearing a Delfee silver necklace, drop earrings, ring and bracelet",
    flip: false,
    imgBox: "-bottom-[14%] h-[86%] aspect-[984/1232]",
    bg: "radial-gradient(65% 55% at 50% 38%, #93506f 0%, #6a2f50 42%, #3a1229 100%)",
    // Each word wears the other cover's backdrop: HER in his sand, HIM in her plum.
    wordCls: "bg-gradient-to-b from-[#fffaf2] via-[#ecdfcd] to-[#cdb89c] bg-clip-text text-transparent",
    // Light: the frosted plate carries the copy, so the silver stays visible.
    shade: "from-[#2a0b1c]/70 via-transparent",
    eyebrow: "text-[#f3d77a]",
    text: "text-white",
    sub: "text-white/70",
    ctaCls: "bg-[#f3d77a] text-[#2c0b1d] hover:bg-white",
    tile: "bg-white/95",
    plate: "bg-[#2a0b1c]/35 ring-1 ring-white/10",
  },
  {
    key: "men",
    href: "/store?for=men",
    word: "Him",
    edit: "The Men's Edit",
    cta: "Shop Men",
    // Cut out from public/images/image1.png: squared stance, eyes on the
    // lens, silver chain, ring, bracelet and stud all visible.
    image: "/images/home/shop-men-silver-v2.png",
    alt: "Man wearing a Delfee silver chain, ring, bracelet and stud earring",
    flip: false,
    imgBox: "-bottom-[14%] h-[86%] aspect-[697/1143]",
    bg: "radial-gradient(65% 55% at 50% 38%, #fffaf2 0%, #ecdfcd 48%, #cdb89c 100%)",
    wordCls: "bg-gradient-to-b from-[#93506f] via-[#6a2f50] to-[#3a1229] bg-clip-text text-transparent",
    // No wash: over the black shirt it would only turn it grey, and the
    // footer copy already sits on the sand.
    shade: "from-transparent via-transparent",
    eyebrow: "text-[#7a5a14]",
    text: "text-[#2c0b1d]",
    sub: "text-[#2c0b1d]/70",
    ctaCls: "bg-[#2c0b1d] text-[#f3d77a] hover:bg-[#5D2E46]",
    tile: "bg-white",
    plate: "bg-[#fbf5ec]/70 ring-1 ring-white/60",
  },
] as const

export default async function ShopForV2({ countryCode }: { countryCode: string }) {
  const [women, men] = await Promise.all([
    teaserFor("women", countryCode),
    teaserFor("men", countryCode),
  ])
  const teasers: Record<string, Teaser | null> = { women, men }

  return (
    <section className="content-container pt-16 pb-14 small:pt-24 small:pb-20">
      {/* The giant words are decorative; this is the section's real heading. */}
      <h2 className="sr-only">Shop for Her &amp; Him</h2>
      <div className="flex flex-col gap-4 small:flex-row small:gap-3">
        {PANELS.map((p) => {
          const t = teasers[p.key]
          return (
            <div
              key={p.key}
              className="group/panel relative h-[34rem] overflow-hidden rounded-[2rem] transition-[flex-grow] duration-700 ease-out small:h-[38rem] small:flex-1 small:hover:flex-[1.35] medium:h-[40rem]"
              style={{ background: p.bg }}
            >
              {/* Whole cover opens the edit */}
              <LocalizedClientLink
                href={p.href}
                aria-label={`${p.cta}: ${p.edit}`}
                className="absolute inset-0 z-[3]"
              />

              {/* Giant word behind the model */}
              <span
                className={`${poster.className} pointer-events-none absolute inset-x-0 top-[3%] z-0 select-none whitespace-nowrap text-center text-[62vw] uppercase leading-[0.8] tracking-[0.01em] transition-transform duration-700 group-hover/panel:scale-[1.03] small:text-[25vw] large:text-[24rem] ${p.wordCls}`}
                aria-hidden
              >
                {p.word}
              </span>

              {/* Model, in front of the word */}
              <div
                className={`pointer-events-none absolute left-1/2 z-[1] -translate-x-1/2 ${p.imgBox}`}
              >
                <div className={`absolute inset-0 ${p.flip ? "-scale-x-100" : ""}`}>
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 45vw"
                    className="origin-bottom object-contain object-bottom transition-transform duration-700 ease-out group-hover/panel:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Bottom shade so the footer reads over the photo */}
              <div
                className={`pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[42%] bg-gradient-to-t ${p.shade} to-transparent`}
                aria-hidden
              />

              {/* Footer: edit name + CTA, and the newest pieces */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] flex flex-col gap-5 p-4 xsmall:p-6 tablet:flex-row tablet:items-end tablet:justify-between">
                {/* Frosted plate keeps the copy readable over the photo */}
                <div className={`w-fit rounded-[1.5rem] p-5 backdrop-blur-md ${p.plate}`}>
                  <p className={`text-[0.75rem] font-bold uppercase tracking-[0.3em] ${p.eyebrow}`}>
                    {p.edit}
                  </p>
                  {t && (
                    <p className={`mt-1.5 text-[0.8125rem] uppercase tracking-[0.14em] ${p.sub}`}>
                      <span className={`font-display text-[1.5rem] font-bold normal-case tracking-normal [font-variant-numeric:lining-nums] ${p.text}`}>
                        {t.count}
                      </span>{" "}
                      designs
                      {t.from && (
                        <>
                          {" "}· from{" "}
                          <span className={`font-display text-[1.5rem] font-bold normal-case tracking-normal [font-variant-numeric:lining-nums] ${p.text}`}>
                            {t.from}
                          </span>
                        </>
                      )}
                    </p>
                  )}
                  <LocalizedClientLink
                    href={p.href}
                    className={`group/cta pointer-events-auto mt-4 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[0.8125rem] font-bold uppercase tracking-[0.18em] shadow-[0_12px_24px_-12px_rgba(0,0,0,0.55)] transition-all duration-300 hover:gap-3 ${p.ctaCls}`}
                  >
                    {p.cta}
                    <span className="transition-transform duration-300 group-hover/cta:translate-x-1" aria-hidden>
                      →
                    </span>
                  </LocalizedClientLink>
                </div>

                {t && t.picks.length > 0 && (
                  <ul className="pointer-events-auto hidden gap-2.5 tablet:flex">
                    {t.picks.map((pk, i) => (
                      <li
                        key={pk.handle}
                        className="translate-y-0 transition-transform duration-500 small:translate-y-2 small:opacity-90 small:group-hover/panel:translate-y-0 small:group-hover/panel:opacity-100"
                        style={{ transitionDelay: `${i * 60}ms` }}
                      >
                        <LocalizedClientLink
                          href={`/products/${pk.handle}`}
                          title={pk.title}
                          className={`group/pick block w-[4.75rem] overflow-hidden rounded-xl shadow-[0_10px_20px_-12px_rgba(0,0,0,0.6)] medium:w-[5.25rem] ${p.tile}`}
                        >
                          <span className="relative block aspect-square overflow-hidden">
                            <Image
                              src={pk.thumbnail}
                              alt={pk.title}
                              fill
                              sizes="84px"
                              className="object-cover transition-transform duration-500 group-hover/pick:scale-110"
                            />
                          </span>
                          {pk.price && (
                            <span className="block px-1 py-1 text-center font-display text-[1.125rem] leading-tight font-bold text-[#2c0b1d] [font-variant-numeric:lining-nums]">
                              {pk.price}
                            </span>
                          )}
                        </LocalizedClientLink>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
