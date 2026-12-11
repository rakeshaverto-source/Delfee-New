// Shared by the server page (CMS mapping) and the client hero component.
// Kept out of hero.tsx: a "use client" module's functions cannot be
// called from a server component.

export type HeroSlide = {
  image: string
  eyebrow?: string | null
  title: [string, string]
  body?: string | null
  cta: { label: string; href: string }
  secondary?: { label: string; href: string } | null
  position?: string
}

/** A row of the CMS `cms_hero_slides` table (CMS Admin → Homepage → Hero Slides). */
export type CmsHeroSlide = {
  image_url?: string | null
  accent_text?: string | null
  headline_line1?: string | null
  headline_line2?: string | null
  cta_label?: string | null
  cta_href?: string | null
  cta_secondary_label?: string | null
  cta_secondary_href?: string | null
}

/**
 * CMS rows → slides. A row needs an image and a first headline line to be
 * usable; anything else falls back to a sensible default. Returns null when
 * nothing usable is published, so the built-in slides below are shown.
 */
export function fromCms(rows?: CmsHeroSlide[] | null): HeroSlide[] | null {
  const slides = (rows || [])
    .filter((r) => r.image_url && r.headline_line1)
    .map((r) => ({
      image: r.image_url!,
      eyebrow: r.accent_text,
      title: [r.headline_line1!, r.headline_line2 || ""] as [string, string],
      cta: { label: r.cta_label || "Shop Now", href: r.cta_href || "/store" },
      secondary: r.cta_secondary_label
        ? { label: r.cta_secondary_label, href: r.cta_secondary_href || "/store" }
        : null,
      position: "object-[70%_center]",
    }))
  return slides.length ? slides : null
}
