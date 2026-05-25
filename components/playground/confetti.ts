/* Mobile-first tap confetti.
   Uses GSAP Physics2DPlugin (free in 3.13+) to fling DOM particles
   from a screen coordinate. Loaded lazily so it never blocks paint.
   Honors prefers-reduced-motion. */

let gsapRef: typeof import("gsap").gsap | null = null
let loading: Promise<void> | null = null

const COLORS = [
  "var(--magic-pink)",
  "var(--magic-yellow)",
  "var(--magic-blue)",
  "var(--magic-mint)",
  "var(--magic-purple)",
  "var(--magic-orange)",
  "var(--magic-lime)",
  "var(--magic-red)",
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  )
}

async function ensureGsap() {
  if (gsapRef) return
  if (!loading) {
    loading = (async () => {
      const gsapModule = await import("gsap")
      const physics = await import("gsap/Physics2DPlugin")
      const gsap = gsapModule.gsap
      gsap.registerPlugin(physics.Physics2DPlugin)
      gsapRef = gsap
    })()
  }
  await loading
}

type BurstOptions = {
  count?: number
  /** spread cone in degrees, centered on `direction` */
  spread?: number
  /** base direction in degrees (90 = up in screen space) */
  direction?: number
  power?: number
}

export async function burst(x: number, y: number, opts: BurstOptions = {}) {
  if (typeof window === "undefined") return
  const reduced = prefersReducedMotion()
  const count = reduced ? 6 : opts.count ?? 26
  const spread = opts.spread ?? 110
  const direction = opts.direction ?? 90
  const power = opts.power ?? (reduced ? 220 : 460)

  await ensureGsap()
  const gsap = gsapRef
  if (!gsap) return

  const frag = document.createDocumentFragment()
  const nodes: HTMLElement[] = []

  for (let i = 0; i < count; i++) {
    const p = document.createElement("div")
    p.className = "magic-particle"
    const size = 8 + Math.random() * 12
    p.style.width = `${size}px`
    p.style.height = `${size}px`
    p.style.background = COLORS[i % COLORS.length]
    p.style.borderRadius = Math.random() > 0.5 ? "50%" : "3px"
    p.style.left = `${x}px`
    p.style.top = `${y}px`
    frag.appendChild(p)
    nodes.push(p)
  }
  document.body.appendChild(frag)

  nodes.forEach((p) => {
    const angle = direction + gsap.utils.random(-spread / 2, spread / 2)
    const velocity = power * gsap.utils.random(0.5, 1.1)
    gsap.fromTo(
      p,
      { x: 0, y: 0, opacity: 1, scale: gsap.utils.random(0.6, 1.2) },
      {
        duration: gsap.utils.random(0.9, 1.5),
        physics2D: { velocity, angle: -angle, gravity: 900 },
        rotation: gsap.utils.random(-320, 320),
        opacity: 0,
        ease: "none",
        onComplete: () => p.remove(),
      },
    )
  })
}

/** Convenience: fire a burst from the center of an element. */
export function burstFromElement(el: Element, opts: BurstOptions = {}) {
  const r = el.getBoundingClientRect()
  return burst(r.left + r.width / 2, r.top + r.height / 2, opts)
}
