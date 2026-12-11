import { listCategories } from "@lib/data/categories"
import { visibleCategoriesFor } from "@lib/util/category-visibility"
import { getStoreInfo, getFooterSettings, getMenus } from "@lib/data/cms"
import { BRAND } from "@lib/constants.brand"
import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

/* ─── Static Data ─────────────────────────────────────── */

const footerLinks = {
  "Know Your Jewellery": [
    { name: "Jewellery Care", href: "/jewellery-care" },
    { name: "Ring Size Guide", href: "/size-guide" },
    { name: "Authenticity", href: "/authenticity" },
  ],
  Help: [
    { name: "Track Your Order", href: "/track-order" },
    { name: "Returns & Exchange", href: "/returns-and-exchange" },
    { name: "FAQs", href: "/faq" },
  ],
  "About Delfee": [
    { name: "Our Story", href: "/about" },
    { name: "Book an Appointment", href: "/book-appointment" },
  ],
}

// Same promises the homepage makes, each backed by a policy page.
const PROMISES = [
  { title: "925 Sterling Silver", text: "92.5% pure, every piece", href: "/authenticity" },
  { title: "Free Shipping", text: "On orders above ₹5,000", href: "/shipping-policy" },
  { title: "7-Day Returns", text: "Easy return or exchange", href: "/returns-and-exchange" },
  { title: "Tracked Delivery", text: "Live tracking, every order", href: "/track-order" },
]

const MAPS_HREF = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${BRAND.name} ${BRAND.contact.addressFull}`
)}`

// The policy strip at the bottom of the footer carries Privacy, Terms, Refund &
// Cancellation, Shipping and Contact. That is the exact set Razorpay checks for
// during merchant verification, so those five links live THERE and are
// deliberately not repeated in the columns above — keep it that way when adding
// links here.

/* Social icons keyed by store_info field — href comes from the CMS at runtime */
const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  Instagram: (
    <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  ),
  Facebook: (
    <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  Pinterest: (
    <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.042-3.441.219-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24 18.635 24 24.001 18.633 24.001 12.013 24.001 5.393 18.635.026 12.017.026V0z" />
    </svg>
  ),
  YouTube: (
    <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
}

/* ─── Contact Icon Button ─────────────────────────────── */

/* ─── Inline contact-detail icons ─────────────────────── */
/* Decorative only — each sits beside text that already names it, so they're
   hidden from assistive tech rather than announced twice. */

const inlineIcon = "w-3.5 h-3.5 mt-[3px] shrink-0 text-white/40"

function PinIcon() {
  return (
    <svg className={inlineIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg className={inlineIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg className={inlineIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  )
}

function ContactBtn({ href, title, children }: { href: string; title: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-white/50 hover:text-[var(--color-gold)] transition-all duration-300"
      title={title}
    >
      {children}
    </a>
  )
}

/* ─── Footer Component ────────────────────────────────── */

export default async function Footer() {
  const [productCategories, storeInfo, footerSettings, footerMenus] =
    await Promise.all([
      listCategories(),
      getStoreInfo(),
      getFooterSettings(),
      getMenus(["footer_col_1", "footer_col_2", "footer_col_3"]),
    ])
  const topLevelCategories = visibleCategoriesFor(productCategories, "footer")

  const tagline = footerSettings?.tagline || BRAND.tagline

  // Footer link columns: prefer CMS menus, fall back to the curated defaults.
  const cmsColumns = ["footer_col_1", "footer_col_2", "footer_col_3"]
    .map((loc) => footerMenus[loc])
    .filter((m): m is { name: string; items: { label: string; href: string }[] } => !!m && m.items.length > 0)
    .map((m) => ({
      title: m.name,
      links: m.items.map((i) => ({ name: i.label, href: i.href })),
    }))
  const linkColumns =
    cmsColumns.length > 0
      ? cmsColumns
      : Object.entries(footerLinks).map(([title, links]) => ({ title, links }))

  const email = storeInfo?.email || "enquire@delfee.in"
  const phone = storeInfo?.phone || ""
  const whatsapp = storeInfo?.whatsapp || ""
  const telHref = phone ? `tel:${phone.replace(/\s/g, "")}` : undefined
  const whatsappHref = whatsapp
    ? `https://wa.me/${whatsapp.replace(/[^\d]/g, "")}`
    : undefined

  // Social icons are data-driven: render only the ones with a URL set in CMS.
  const socials = [
    { name: "Instagram", href: storeInfo?.instagram },
    { name: "Facebook", href: storeInfo?.facebook },
    { name: "Pinterest", href: storeInfo?.pinterest },
    { name: "YouTube", href: storeInfo?.youtube },
  ].filter((s): s is { name: string; href: string } => !!s.href)

  return (
    <footer className="w-full relative overflow-hidden font-outfit [background:var(--gradient-footer)] pb-[76px] small:pb-0">
      {/* Soft gold glow, top-left */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.10),transparent_65%)]"
      />

      {/* Top accent line */}
      <div className="h-[2px] w-full [background:linear-gradient(90deg,transparent,var(--color-gold),transparent)]" />

      <div className="content-container relative z-10">

        {/* ─── Brand Row ──────────────────────────── */}
        <div className="pt-10 pb-8 small:pt-12 small:pb-10 grid gap-8 small:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] small:items-center border-b border-white/[0.08]">
          <div>
            <Image
              src="/images/logo-light.png"
              alt={BRAND.name}
              width={140}
              height={48}
              className="h-10 small:h-12 w-auto object-contain"
            />
            <p className="mt-4 font-display italic text-[1.375rem] small:text-[1.5rem] leading-snug text-white/85 max-w-sm">
              Made by hand, made to last.
            </p>
            <p className="mt-2 text-[0.8125rem] text-white/50 max-w-sm leading-relaxed">
              {tagline} in pure 925 sterling silver.
            </p>
          </div>

          {/* Our promises — each links to the policy that backs it */}
          <ul className="grid grid-cols-2 small:grid-cols-4 gap-3">
            {PROMISES.map((p) => (
              <li key={p.title}>
                <LocalizedClientLink
                  href={p.href}
                  className="group block h-full rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-4 transition-colors duration-300 hover:border-[#D4AF37]/40 hover:bg-white/[0.06]"
                >
                  <span className="block h-px w-6 bg-[var(--color-gold)] transition-all duration-300 group-hover:w-10" />
                  <span className="mt-3 block font-display text-[1.125rem] leading-tight text-white">
                    {p.title}
                  </span>
                  <span className="mt-1 block text-[0.75rem] leading-snug text-white/50">{p.text}</span>
                </LocalizedClientLink>
              </li>
            ))}
          </ul>
        </div>

        {/* ─── Main Links Grid ────────────────────── */}
        <div className="grid grid-cols-2 xsmall:grid-cols-3 small:grid-cols-12 gap-x-6 gap-y-8 py-8 small:py-10">
          {/* Dynamic categories column — two lists side by side */}
          {topLevelCategories.length > 0 && (
            <div className="col-span-2 xsmall:col-span-3 small:col-span-3 flex flex-col gap-y-3">
              <span className="text-[0.6875rem] font-semibold tracking-[0.15em] uppercase text-[var(--color-gold)] mb-1">
                Shop by Category
              </span>
              <ul className="grid grid-cols-2 xsmall:grid-cols-3 small:grid-cols-2 gap-x-6 gap-y-2">
                {/* All categories, not a slice: the previous `.slice(0, 6)`
                    silently dropped whatever ranked lowest, which hid Coins
                    (ranked last) from the footer entirely. */}
                {topLevelCategories.map((c) => (
                  <li key={c.id}>
                    <LocalizedClientLink
                      className="text-[0.8125rem] text-white/50 hover:text-white transition-colors duration-300"
                      href={`/categories/${c.handle}`}
                    >
                      {c.name}
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Link columns — CMS menus with hardcoded fallback */}
          {linkColumns.map((column) => (
            <div key={column.title} className="small:col-span-2 flex flex-col gap-y-3">
              <span className="text-[0.6875rem] font-semibold tracking-[0.15em] uppercase text-[var(--color-gold)] mb-1">
                {column.title}
              </span>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.name}`}>
                    <LocalizedClientLink
                      className="text-[0.8125rem] text-white/50 hover:text-white transition-colors duration-300"
                      href={link.href}
                    >
                      {link.name}
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Us column */}
          <div className="flex flex-col gap-y-3 col-span-2 xsmall:col-span-3 small:col-span-3">
            <span className="text-[0.6875rem] font-semibold tracking-[0.15em] uppercase text-[var(--color-gold)] mb-1">
              Contact Us
            </span>
            <div className="text-[0.8125rem] text-white/50 leading-relaxed space-y-2">
              <p className="text-white/80 font-medium">
                {BRAND.legalName} ({BRAND.name})
              </p>

              {/* Single corrected line. BRAND.contact.addressLines still holds
                  the older two-line form ("… Sector 19C" / "Sector 19, …")
                  used by the contact and policy pages. */}
              <div className="flex items-start gap-2">
                <PinIcon />
                <address className="not-italic text-white/50">
                  Shop No. 62, Sector 19C, Chandigarh - 160019
                </address>
              </div>

              <div className="flex items-start gap-2">
                <MailIcon />
                <a
                  href={`mailto:${email}`}
                  className="text-[var(--color-gold)]/80 hover:text-[var(--color-gold)] transition-colors duration-300"
                >
                  {email}
                </a>
              </div>

              <div className="flex items-start gap-2">
                <PhoneIcon />
                <a
                  href={`tel:${(phone || BRAND.contact.phone).replace(/[^\d+]/g, "")}`}
                  className="text-white/50 hover:text-[var(--color-gold)] transition-colors duration-300"
                >
                  {phone || BRAND.contact.phone}
                </a>
              </div>
            </div>

            <a
              href={MAPS_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-[#D4AF37]/50 px-5 py-2.5 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[var(--color-gold-light)] transition-colors duration-300 hover:bg-[var(--color-gold)] hover:text-[var(--color-plum-deep)]"
            >
              Get Directions <span aria-hidden>→</span>
            </a>

            {/* Contact icons row */}
            <div className="flex items-center gap-3 mt-2">
              {telHref && (
                <ContactBtn href={telHref} title="Call Us">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </ContactBtn>
              )}
              {whatsappHref && (
                <ContactBtn href={whatsappHref} title="WhatsApp">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </ContactBtn>
              )}
            </div>
          </div>
        </div>

        {/* ─── Divider ────────────────────────────── */}
        <div className="h-px w-full bg-white/[0.07]" />

        {/* ─── Bottom Bar ─────────────────────────── */}
        <div className="py-6 flex flex-col small:flex-row items-start small:items-center justify-between gap-6">
          {/* Social links — only those with a URL configured in CMS */}
          {socials.length > 0 && (
            <div className="flex items-center gap-5">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/30 hover:text-[var(--color-gold)] transition-all duration-300 hover:scale-110"
                  title={social.name}
                >
                  {SOCIAL_ICONS[social.name]}
                </a>
              ))}
            </div>
          )}

          {/* Payment methods */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="mr-2 text-[0.6875rem] font-semibold uppercase tracking-[0.15em] text-white/50">Secure payments</span>
            {/* Visa */}
            <div className="h-9 w-[4.5rem] rounded-md bg-white shadow-sm flex items-center justify-center px-3 py-1.5">
              <svg viewBox="0 0 780 500" className="w-full h-full">
                <path d="M293.2 348.7l33.4-195.8h53.4l-33.4 195.8h-53.4zM538.7 158.6c-10.6-4-27.2-8.3-47.9-8.3-52.8 0-90 26.6-90.3 64.7-.3 28.2 26.6 43.9 46.9 53.3 20.9 9.6 27.9 15.7 27.8 24.3-.1 13.1-16.7 19.1-32.1 19.1-21.4 0-32.8-3-50.4-10.2l-6.9-3.1-7.5 44c12.5 5.5 35.6 10.2 59.6 10.5 56.1 0 92.5-26.3 92.9-67 .2-22.3-14-39.3-44.8-53.3-18.6-9.1-30.1-15.1-30-24.3 0-8.1 9.7-16.8 30.6-16.8 17.4-.3 30.1 3.5 39.9 7.5l4.8 2.3 7.4-42.7zM676.3 152.9h-41.3c-12.8 0-22.4 3.5-28 16.3l-79.3 179.5h56.1s9.2-24.1 11.2-29.4c6.1 0 60.6.1 68.4.1 1.6 6.9 6.5 29.3 6.5 29.3h49.6l-43.2-195.8zm-65.8 126.4c4.4-11.3 21.3-54.7 21.3-54.7-.3.5 4.4-11.3 7.1-18.7l3.6 16.9s10.2 46.8 12.4 56.6h-44.4zM232.1 152.9L179.6 290l-5.6-27.1c-9.7-31.2-39.9-65.1-73.7-82l47.8 167.7h56.5l84-195.8h-56.5z" fill="#1a1f71"/>
                <path d="M124.7 152.9H38.2l-.7 3.8c67 16.2 111.4 55.4 129.8 102.4l-18.7-90c-3.2-12.4-12.6-15.8-23.9-16.2z" fill="#f9a533"/>
              </svg>
            </div>
            {/* Mastercard */}
            <div className="h-9 w-[4.5rem] rounded-md bg-white shadow-sm flex items-center justify-center px-3 py-1.5">
              <svg viewBox="0 0 780 500" className="w-full h-full">
                <circle cx="312" cy="250" r="195" fill="#eb001b"/>
                <circle cx="468" cy="250" r="195" fill="#f79e1b"/>
                <path d="M390 100.2c-48.4 38.1-79.4 97.2-79.4 163.8s31 125.7 79.4 163.8c48.4-38.1 79.4-97.2 79.4-163.8S438.4 138.3 390 100.2z" fill="#ff5f00"/>
              </svg>
            </div>
            {/* RuPay, UPI, Razorpay — official vector logos (public/images/payments) */}
            <div className="h-9 w-[4.5rem] rounded-md bg-white shadow-sm flex items-center justify-center px-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/payments/rupay.svg" alt="RuPay" className="h-[14px] w-auto max-w-full object-contain" loading="lazy" />
            </div>
            <div className="h-9 w-[4.5rem] rounded-md bg-white shadow-sm flex items-center justify-center px-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/payments/upi.svg" alt="UPI" className="h-[18px] w-auto max-w-full object-contain" loading="lazy" />
            </div>
            <div className="h-9 w-[4.5rem] rounded-md bg-white shadow-sm flex items-center justify-center px-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/payments/razorpay.svg" alt="Razorpay" className="h-[13px] w-auto max-w-full object-contain" loading="lazy" />
            </div>
            {/* Cash on Delivery — offered at checkout */}
            <div className="h-9 rounded-md border border-[#D4AF37]/50 bg-white/[0.06] flex items-center justify-center px-3 text-[0.75rem] font-bold uppercase tracking-[0.12em] text-[var(--color-gold-light)] leading-none">
              Cash on Delivery
            </div>
          </div>
        </div>

        {/* ─── Copyright ──────────────────────────── */}
        <div className="pb-6 flex flex-col small:flex-row items-start small:items-center justify-between gap-3 border-t border-white/[0.05] pt-5">
          <p
            className="text-[0.75rem] text-white/45 tracking-wide"
            suppressHydrationWarning
          >
            {BRAND.copyright(new Date().getFullYear())}
            <span className="mx-2 text-white/20">·</span>
            Designed by{" "}
            <a
              href="https://avertomedia.com"
              target="_blank"
              rel="noopener"
              className="font-semibold text-[var(--color-gold-light)] hover:text-white transition-colors duration-300"
            >
              Averto Media
            </a>
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <LocalizedClientLink href="/privacy-policy" className="text-[0.75rem] text-white/50 hover:text-[var(--color-gold-light)] transition-colors duration-300">
              Privacy Policy
            </LocalizedClientLink>
            <span className="text-white/20">|</span>
            <LocalizedClientLink href="/terms-and-conditions" className="text-[0.75rem] text-white/50 hover:text-[var(--color-gold-light)] transition-colors duration-300">
              Terms & Conditions
            </LocalizedClientLink>
            <span className="text-white/20">|</span>
            <LocalizedClientLink href="/returns-and-exchange" className="text-[0.75rem] text-white/50 hover:text-[var(--color-gold-light)] transition-colors duration-300">
              Refund & Cancellation
            </LocalizedClientLink>
            <span className="text-white/20">|</span>
            <LocalizedClientLink href="/shipping-policy" className="text-[0.75rem] text-white/50 hover:text-[var(--color-gold-light)] transition-colors duration-300">
              Shipping Policy
            </LocalizedClientLink>
            <span className="text-white/20">|</span>
            <LocalizedClientLink href="/contact" className="text-[0.75rem] text-white/50 hover:text-[var(--color-gold-light)] transition-colors duration-300">
              Contact Us
            </LocalizedClientLink>
          </div>
        </div>
      </div>
    </footer>
  )
}
