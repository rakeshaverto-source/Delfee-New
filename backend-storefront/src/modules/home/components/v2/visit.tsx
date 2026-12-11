import Image from "next/image"
import { CalendarHeart, Mail, MapPin, Navigation, Phone } from "lucide-react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { BRAND } from "@lib/constants.brand"

// What a store appointment is for — try-on and one-to-one help.
const PERKS = ["Try every piece on", "One-to-one styling help", "Pick the perfect gift"]

const MAPS_HREF = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${BRAND.name} ${BRAND.contact.addressFull}`
)}`

/** Closing invitation: the real Chandigarh store, plus booking. */
export default function VisitV2() {
  return (
    <section className="bg-[var(--color-bg-primary)] pt-16 pb-24 small:pt-20 small:pb-28">
      <div className="page-container">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-[var(--color-plum-deep)] text-white">
          <Image
            src="/images/hero-bridal-edit.png"
            alt=""
            fill
            sizes="100vw"
            className="-z-10 object-cover object-[80%_center] opacity-60"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1c0a14] via-[#1c0a14]/85 to-[#1c0a14]/40" />
          {/* Fine inner frame */}
          <div aria-hidden className="pointer-events-none absolute inset-3 small:inset-4 rounded-[1.5rem] border border-[#D4AF37]/25" />

          <div className="grid items-center gap-10 px-7 py-14 small:grid-cols-[1.15fr_1fr] small:gap-14 small:px-16 small:py-20">
            {/* Invitation */}
            <div>
              <p className="flex items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-gold-light)]">
                <span className="h-px w-8 bg-[var(--color-gold)]" />
                Visit Our Store
              </p>
              <h2 className="mt-4 font-display font-medium text-[2.5rem] small:text-[3.75rem] leading-[1]">
                See it, try it,
                <br />
                <em className="font-normal text-[var(--color-gold-light)]">fall for it</em>
              </h2>
              <p className="mt-6 max-w-[480px] text-[1rem] leading-relaxed text-white/75">
                Book a private appointment at our Chandigarh store and let us help
                you find the piece that feels like yours.
              </p>

              <ul className="mt-7 flex flex-wrap gap-2.5">
                {PERKS.map((p) => (
                  <li
                    key={p}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-[0.8125rem] text-white/90"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-gold-light)]" />
                    {p}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <LocalizedClientLink
                  href="/book-appointment"
                  className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-gold)] px-7 py-3.5 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-plum-deep)] shadow-[0_10px_30px_-10px_rgba(212,175,55,0.6)] hover:bg-white transition-colors"
                >
                  <CalendarHeart className="h-4 w-4" strokeWidth={1.75} />
                  Book an Appointment
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </LocalizedClientLink>
                <LocalizedClientLink
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-white/40 px-7 py-3.5 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] hover:bg-white/10 transition-colors"
                >
                  Contact Us
                </LocalizedClientLink>
              </div>
            </div>

            {/* Store card */}
            <div className="rounded-[1.5rem] border border-white/15 bg-white/[0.08] p-6 small:p-8 backdrop-blur-md">
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-[var(--color-gold-light)]">
                The {BRAND.name} Store
              </p>
              <p className="mt-2 font-display text-[2rem] leading-none">Chandigarh</p>

              <ul className="mt-6 divide-y divide-white/10 text-[0.9375rem]">
                <li className="flex gap-3 pb-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-gold-light)]" strokeWidth={1.5} />
                  <span className="text-white/85 leading-snug">
                    {BRAND.contact.addressLines[0]}
                    <br />
                    {BRAND.contact.addressLines[1]}
                  </span>
                </li>
                <li className="flex gap-3 py-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-gold-light)]" strokeWidth={1.5} />
                  <a href={BRAND.contact.phoneHref} className="text-white/85 hover:text-[var(--color-gold-light)] transition-colors">
                    {BRAND.contact.phone}
                  </a>
                </li>
                <li className="flex gap-3 pt-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-gold-light)]" strokeWidth={1.5} />
                  <a href={`mailto:${BRAND.contact.email}`} className="text-white/85 hover:text-[var(--color-gold-light)] transition-colors">
                    {BRAND.contact.email}
                  </a>
                </li>
              </ul>

              <a
                href={MAPS_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-plum-deep)] hover:bg-[var(--color-gold-light)] transition-colors"
              >
                <Navigation className="h-4 w-4" strokeWidth={1.75} />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
