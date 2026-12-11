import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { BRAND } from "@lib/constants.brand"

// Every claim here mirrors a published policy page — keep them in step.
// Each promise is drawn as a hallmark-style seal: a short mark in the
// centre, its words running round the rim.
const PROMISES = [
  {
    mark: "925",
    sub: "Silver",
    ring: "Sterling Silver ✦ 92.5% Pure ✦ Every Piece ✦ ",
    title: "925 Sterling Silver",
    text: "92.5% pure silver in every piece",
    href: "/authenticity",
  },
  {
    mark: "Free",
    sub: "Shipping",
    ring: "Free Shipping ✦ Above ₹5,000 ✦ All India ✦ ",
    title: "Free Shipping",
    text: "On orders above ₹5,000, across India",
    href: "/shipping-policy",
  },
  {
    mark: "7",
    sub: "Days",
    ring: "Easy Returns ✦ Easy Exchange ✦ No Fuss ✦ ",
    title: "7-Day Returns",
    text: "Easy return or exchange, no fuss",
    href: "/returns-and-exchange",
  },
  {
    mark: "Live",
    sub: "Tracking",
    ring: "Live Tracking ✦ Every Order ✦ Door to Door ✦ ",
    title: "Tracked Delivery",
    text: "Every order shipped with live tracking",
    href: "/track-order",
  },
]

// Rim radius in the 120×120 viewBox, and its circumference for textLength.
const R = 47
const RIM = 2 * Math.PI * R

function Seal({ mark, sub, ring, id }: { mark: string; sub: string; ring: string; id: string }) {
  return (
    <div className="relative h-40 w-40 small:h-44 small:w-44 rounded-full transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:shadow-[0_0_40px_6px_rgba(212,175,55,0.35)]">
      {/* Rim text — turns slowly, like a coin (skipped for reduced motion) */}
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 h-full w-full text-[var(--color-gold-light)] motion-safe:animate-[spin_40s_linear_infinite]"
        aria-hidden
      >
        <defs>
          <path id={id} d={`M60,60 m-${R},0 a${R},${R} 0 1,1 ${R * 2},0 a${R},${R} 0 1,1 -${R * 2},0`} />
        </defs>
        {/* Engraved band: the rim text sits between two fine rings */}
        <circle cx="60" cy="60" r="57" fill="#D4AF37" fillOpacity="0.06" stroke="#D4AF37" strokeOpacity="0.7" strokeWidth="0.8" />
        <circle cx="60" cy="60" r="54.5" fill="none" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="0.4" />
        <circle cx="60" cy="60" r="42.5" fill="var(--color-plum-deep)" stroke="#D4AF37" strokeOpacity="0.7" strokeWidth="0.8" />
        <text
          fill="currentColor"
          fillOpacity="0.95"
          fontSize="8"
          fontWeight="600"
          letterSpacing="0.6"
          style={{ fontFamily: "var(--font-display), Georgia, serif" }}
        >
          <textPath href={`#${id}`} textLength={RIM - 2} lengthAdjust="spacing">
            {ring.toUpperCase()}
          </textPath>
        </text>
      </svg>

      {/* Inner stamp — a struck silver coin, built in layers:
          reeded edge → raised polished rim → recessed lathe-turned field. */}
      <div className="absolute inset-[22%] rounded-full bg-[repeating-conic-gradient(from_0deg,#7f858e_0deg_1.5deg,#e6e9ed_1.5deg_3deg)] shadow-[0_10px_22px_-6px_rgba(0,0,0,0.7),0_2px_3px_rgba(0,0,0,0.4)] transition-[filter] duration-500 group-hover:brightness-110">
        {/* Raised rim — light catches the top-left, falls off bottom-right */}
        <div className="absolute inset-[3px] rounded-full bg-[linear-gradient(135deg,#ffffff_0%,#d9dde2_25%,#9aa0a9_50%,#e9ecef_72%,#8a9099_100%)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),inset_0_-1px_2px_rgba(0,0,0,0.35)]">
          {/* Recessed field */}
          <div className="absolute inset-[5px] flex flex-col items-center justify-center overflow-hidden rounded-full bg-[repeating-radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.14)_0px,rgba(255,255,255,0.14)_1px,rgba(0,0,0,0.035)_1px,rgba(0,0,0,0.035)_2px),radial-gradient(circle_at_32%_26%,#fbfcfd_0%,#e4e7eb_30%,#c5cad0_62%,#a3a9b1_100%)] shadow-[inset_0_3px_5px_rgba(0,0,0,0.35),inset_0_-2px_3px_rgba(255,255,255,0.7)]">
            {/* Beaded border just inside the rim */}
            <span className="absolute inset-[4px] rounded-full border-[1.5px] border-dotted border-[#7b818a]/70" />
            {/* Light sheen sweeping across on hover */}
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,0.8)_48%,transparent_62%)] transition-transform duration-700 ease-out group-hover:translate-x-full" />
            {/* Struck lettering — highlight top-left, shadow bottom-right */}
            <span className="relative font-display font-semibold text-[1.75rem] leading-none text-[var(--color-plum-deep)] [text-shadow:-0.5px_-0.5px_0_rgba(255,255,255,0.9),0.75px_0.75px_1px_rgba(0,0,0,0.35)]">
              {mark}
            </span>
            <span className="relative mt-1 text-[0.5625rem] font-bold uppercase tracking-[0.18em] text-[#6E5310] [text-shadow:-0.5px_-0.5px_0_rgba(255,255,255,0.8)]">
              {sub}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function PromiseV2() {
  return (
    <section className="bg-[var(--color-plum-deep)] bg-[radial-gradient(ellipse_at_50%_100%,rgba(212,175,55,0.10),transparent_60%)] text-white py-16 small:py-20">
      <div className="page-container">
        <div className="mx-auto max-w-[720px] text-center">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-gold-light)]">
            The {BRAND.name} Promise
          </p>
          <h2 className="mt-3 font-display font-medium text-[2.25rem] small:text-[3rem] leading-[1.1]">
            Silver you can{" "}
            <em className="font-normal text-[var(--color-gold-light)]">trust</em>
          </h2>
          <p className="mt-4 text-white/75 text-[1rem] leading-relaxed">
            Every piece is checked, packed and tracked with care — from our
            workbench to your doorstep.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-2 small:grid-cols-4 gap-x-4 gap-y-12">
          {PROMISES.map((p, i) => (
            <li key={p.title}>
              <LocalizedClientLink
                href={p.href}
                className="group flex flex-col items-center text-center"
              >
                <Seal mark={p.mark} sub={p.sub} ring={p.ring} id={`promise-ring-${i}`} />
                <p className="mt-5 font-display text-[1.375rem] leading-tight">
                  {p.title}
                </p>
                <p className="mt-1.5 small:whitespace-nowrap text-[0.875rem] leading-snug text-white/75">
                  {p.text}
                </p>
              </LocalizedClientLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
