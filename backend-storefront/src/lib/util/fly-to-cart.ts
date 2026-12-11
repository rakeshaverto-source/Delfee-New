/**
 * "Fly to cart": a copy of the product photo arcs from where it sits on the
 * page into the header bag icon, which then gives a small bounce.
 *
 * Pure DOM + Web Animations API, no state: safe to call after any add. Skipped
 * entirely for visitors who ask for reduced motion.
 */
export function flyToCart(source: HTMLElement | null) {
  if (typeof window === "undefined") return
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return

  // The header renders more than one cart link (desktop / mobile); use the
  // one that is actually visible.
  const target = Array.from(
    document.querySelectorAll<HTMLElement>('[data-testid="nav-cart-link"]')
  ).find((el) => el.offsetParent !== null && el.getBoundingClientRect().width > 0)
  if (!target) return

  const t = target.getBoundingClientRect()
  const s = source?.getBoundingClientRect()

  // Start square, centred on the source (photo), capped so a big photo
  // doesn't cover the page.
  const size = s ? Math.min(140, s.width, s.height) : 56
  const startX = s ? s.left + s.width / 2 - size / 2 : window.innerWidth / 2 - size / 2
  const startY = s ? s.top + s.height / 2 - size / 2 : window.innerHeight / 2 - size / 2
  const endX = t.left + t.width / 2 - size / 2
  const endY = t.top + t.height / 2 - size / 2

  const flyer = document.createElement("div")
  const imgSrc =
    source instanceof HTMLImageElement ? source.currentSrc || source.src : null
  Object.assign(flyer.style, {
    position: "fixed",
    left: `${startX}px`,
    top: `${startY}px`,
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: "16px",
    zIndex: "9999",
    pointerEvents: "none",
    boxShadow: "0 12px 30px rgba(67,24,48,0.28)",
    border: "2px solid #D4AF37",
    background: imgSrc ? `#fff url("${imgSrc}") center/cover no-repeat` : "#5D2E46",
    willChange: "transform, opacity",
  } as CSSStyleDeclaration)
  document.body.appendChild(flyer)

  const dx = endX - startX
  const dy = endY - startY
  // Lift above the straight line first, so the path reads as an arc.
  const lift = Math.min(160, Math.abs(dy) * 0.35 + 60)

  const flight = flyer.animate(
    [
      { transform: "translate(0,0) scale(1)", opacity: 1, borderRadius: "16px" },
      {
        transform: `translate(${dx * 0.45}px, ${dy * 0.35 - lift}px) scale(0.6)`,
        opacity: 1,
        borderRadius: "40%",
        offset: 0.45,
      },
      { transform: `translate(${dx}px, ${dy}px) scale(0.12)`, opacity: 0.6, borderRadius: "50%" },
    ],
    { duration: 850, easing: "cubic-bezier(0.45, 0, 0.25, 1)", fill: "forwards" }
  )

  flight.onfinish = () => {
    flyer.remove()
    target.animate(
      [
        { transform: "scale(1) rotate(0)" },
        { transform: "scale(1.3) rotate(-8deg)" },
        { transform: "scale(0.92) rotate(5deg)" },
        { transform: "scale(1.08) rotate(0)" },
        { transform: "scale(1) rotate(0)" },
      ],
      { duration: 550, easing: "ease-out" }
    )
  }
}
