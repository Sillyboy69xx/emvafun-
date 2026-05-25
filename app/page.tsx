"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Sparkles,
  Cake,
  Palette,
  Coffee,
  PartyPopper,
  Music,
  Star as StarIcon,
  Heart,
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Menu,
  X,
  Smile,
  Wand2,
  Gamepad2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Balloon,
  Block,
  Bunting,
  Cloud,
  HeroCastleScene,
  IceCream,
  Kite,
  Lollipop,
  Rainbow,
  Rocket,
  Star,
  Twinkle,
} from "@/components/playground/svg"
import { burst, burstFromElement } from "@/components/playground/confetti"

const NAV_LINKS = [
  { href: "#activitati", label: "Activități" },
  { href: "#petreceri", label: "Petreceri" },
  { href: "#ateliere", label: "Ateliere" },
  { href: "#cafenea", label: "Cafenea" },
  { href: "#contact", label: "Contact" },
]

const BUBBLE_COLORS = [
  "var(--magic-pink)",
  "var(--magic-yellow)",
  "var(--magic-blue)",
  "var(--magic-mint)",
  "var(--magic-purple)",
  "var(--magic-orange)",
  "var(--magic-lime)",
  "var(--magic-sky)",
]

export default function Page() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cleanup = () => {}

    const init = async () => {
      const gsapModule = await import("gsap")
      const stModule = await import("gsap/ScrollTrigger")
      const splitModule = await import("gsap/SplitText")
      const dragModule = await import("gsap/Draggable")
      const inertiaModule = await import("gsap/InertiaPlugin")

      const gsap = gsapModule.gsap
      const { ScrollTrigger } = stModule
      const { SplitText } = splitModule
      const { Draggable } = dragModule
      const { InertiaPlugin } = inertiaModule
      gsap.registerPlugin(ScrollTrigger, SplitText, Draggable, InertiaPlugin)

      const root = rootRef.current
      if (!root) return

      const ctx = gsap.context(() => {
        /* ── Tap-to-pop: delegated, works on touch instantly ─────── */
        const popOne = (el: Element) => {
          const r = el.getBoundingClientRect()
          burst(r.left + r.width / 2, r.top + r.height / 2, { count: 16, power: 400 })
          gsap.to(el, {
            scale: 0,
            opacity: 0,
            duration: 0.22,
            ease: "back.in(2)",
            onComplete: () => {
              gsap.to(el, {
                scale: 1,
                opacity: 1,
                duration: 0.7,
                delay: 1 + Math.random() * 1.2,
                ease: "elastic.out(1, 0.5)",
              })
            },
          })
        }
        const onPointerDown = (e: Event) => {
          const target = (e.target as Element)?.closest(".poppable")
          if (target) popOne(target)
        }
        root.addEventListener("pointerdown", onPointerDown)

        /* ── Draggable, fling-able toys (touch + inertia) ────────── */
        const dragToys = Draggable.create(".drag-toy", {
          type: "x,y",
          inertia: true,
          bounds: ".hero-stage",
          edgeResistance: 0.7,
          onPress() {
            gsap.to(this.target, { scale: 1.15, duration: 0.2, ease: "back.out(2)" })
          },
          onRelease() {
            gsap.to(this.target, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.4)" })
          },
        })

        /* ── Everything below is auto-motion: gate on reduced-motion ─ */
        const mm = gsap.matchMedia()
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          /* Hero headline — per-character spring reveal via SplitText */
          const titleEl = root.querySelector<HTMLElement>(".hero-title")
          let split: InstanceType<typeof SplitText> | null = null
          const tl = gsap.timeline({ delay: 0.15 })
          if (titleEl) {
            split = new SplitText(titleEl, { type: "chars" })
            tl.from(split.chars, {
              yPercent: 130,
              opacity: 0,
              rotation: 8,
              stagger: 0.035,
              duration: 0.8,
              ease: "back.out(2)",
            })
          }
          tl.from(".hero-badge", { scale: 0, rotation: -180, duration: 0.7, ease: "elastic.out(1, 0.5)" }, 0)
            .from(".hero-sub", { y: 26, opacity: 0, duration: 0.7, ease: "power2.out" }, "-=0.3")
            .from(".hero-cta > *", { y: 26, opacity: 0, stagger: 0.12, duration: 0.6, ease: "back.out(2)" }, "-=0.3")
            .from(".hero-quick > *", { y: 20, opacity: 0, stagger: 0.08, duration: 0.5, ease: "power2.out" }, "-=0.2")
            .from(".hero-stage", { scale: 0.85, opacity: 0, duration: 0.9, ease: "back.out(1.5)" }, "-=0.9")

          /* Cloud drift */
          gsap.to(".cloud-1", { x: 80, duration: 9, repeat: -1, yoyo: true, ease: "sine.inOut" })
          gsap.to(".cloud-2", { x: -110, duration: 11, repeat: -1, yoyo: true, ease: "sine.inOut" })
          gsap.to(".cloud-3", { x: 60, duration: 13, repeat: -1, yoyo: true, ease: "sine.inOut" })

          /* Floating balloons */
          gsap.utils.toArray<HTMLElement>(".balloon").forEach((el, i) => {
            gsap.to(el, {
              y: -28,
              rotation: i % 2 === 0 ? 7 : -7,
              duration: 3 + i * 0.35,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            })
          })

          /* Drifting interactive bubbles (autonomous wander) */
          gsap.utils.toArray<HTMLElement>(".bubble").forEach((el, i) => {
            gsap.to(el, {
              y: `+=${gsap.utils.random(-40, -90)}`,
              x: `+=${gsap.utils.random(-30, 30)}`,
              duration: gsap.utils.random(4, 7),
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: i * 0.15,
            })
          })

          /* Sparkle twinkles */
          gsap.utils.toArray<HTMLElement>(".sparkle-bit").forEach((el, i) => {
            gsap.to(el, {
              scale: 1.5,
              opacity: 0.2,
              rotation: 180,
              duration: 1.4 + (i % 3) * 0.5,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: i * 0.2,
            })
          })

          /* Hero SVG scene life */
          gsap.to(".scene-sun", { rotation: 360, duration: 26, repeat: -1, ease: "linear" })
          gsap.to(".scene-cloud", { x: 26, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut" })
          gsap.to(".scene-balloon", { y: -16, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.4 })
          gsap.to(".scene-flag", { rotation: 9, duration: 1.2, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.2 })
          gsap.to(".scene-mascot", { y: -10, rotation: 2, duration: 2.4, repeat: -1, yoyo: true, ease: "sine.inOut" })
          gsap.to(".scene-wave", { rotation: -34, duration: 0.6, repeat: -1, yoyo: true, ease: "sine.inOut" })
          gsap.to(".scene-twinkle", { scale: 0.2, opacity: 0.3, duration: 1.1, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.3, transformOrigin: "center" })
          gsap.to(".rocket-flame", { scaleY: 0.7, transformOrigin: "top", duration: 0.18, repeat: -1, yoyo: true, ease: "sine.inOut" })

          /* Bunting flutter */
          gsap.to(".bunting-flag", { rotation: 6, duration: 1.6, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: { each: 0.08, from: "center" } })

          /* Drag-toy idle bob */
          gsap.to(".drag-toy", { y: "+=10", duration: 2.6, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.3 })

          /* Slow rotators */
          gsap.to(".rotate-slow", { rotation: 360, duration: 22, repeat: -1, ease: "linear" })

          /* Marquee */
          gsap.to(".marquee-track", { xPercent: -50, duration: 24, ease: "linear", repeat: -1 })

          /* Scroll reveals */
          gsap.utils.toArray<HTMLElement>(".reveal-up").forEach((el) => {
            gsap.from(el, {
              y: 70,
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 88%" },
            })
          })
          gsap.utils.toArray<HTMLElement>(".reveal-pop").forEach((el, i) => {
            gsap.from(el, {
              scale: 0.6,
              opacity: 0,
              rotation: i % 2 === 0 ? -7 : 7,
              duration: 0.7,
              ease: "back.out(1.8)",
              scrollTrigger: { trigger: el, start: "top 92%" },
            })
          })

          /* Activities cards staggered tumble-in */
          gsap.from(".activity-card", {
            y: 90,
            opacity: 0,
            rotation: 5,
            stagger: 0.1,
            duration: 0.8,
            ease: "back.out(1.7)",
            scrollTrigger: { trigger: ".activities-grid", start: "top 82%" },
          })

          /* Parallax depth layers in hero (scroll-scrubbed) */
          gsap.to(".depth-back", {
            yPercent: 24,
            ease: "none",
            scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: 1 },
          })
          gsap.to(".depth-mid", {
            yPercent: 14,
            ease: "none",
            scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: 1 },
          })

          /* Castle/about parallax */
          gsap.to(".castle-img", {
            y: -50,
            scrollTrigger: { trigger: ".castle-section", start: "top bottom", end: "bottom top", scrub: 1 },
          })

          /* Pointer parallax — DESKTOP ONLY (fine pointer). Mobile relies on
             scroll + tap, never hover. */
          const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches
          let onMove: ((e: PointerEvent) => void) | null = null
          if (finePointer) {
            const layers = gsap.utils.toArray<HTMLElement>(".pointer-parallax")
            const setters = layers.map((el) => ({
              x: gsap.quickTo(el, "x", { duration: 0.8, ease: "power3" }),
              y: gsap.quickTo(el, "y", { duration: 0.8, ease: "power3" }),
              depth: Number(el.dataset.depth ?? 1),
            }))
            onMove = (e: PointerEvent) => {
              const cx = (e.clientX / window.innerWidth - 0.5) * 2
              const cy = (e.clientY / window.innerHeight - 0.5) * 2
              setters.forEach((s) => {
                s.x(cx * 26 * s.depth)
                s.y(cy * 26 * s.depth)
              })
            }
            window.addEventListener("pointermove", onMove)
          }

          return () => {
            split?.revert()
            if (onMove) window.removeEventListener("pointermove", onMove)
          }
        })

        cleanup = () => {
          root.removeEventListener("pointerdown", onPointerDown)
          dragToys.forEach((d) => d.kill())
          mm.revert()
        }
      }, rootRef)

      const prevCleanup = cleanup
      cleanup = () => {
        prevCleanup()
        ctx.revert()
      }
    }

    init()
    return () => cleanup()
  }, [])

  const fireCta = (e: React.MouseEvent<HTMLElement>) => {
    burstFromElement(e.currentTarget, { count: 36, power: 540, spread: 130 })
  }

  return (
    <div ref={rootRef} className="relative overflow-x-hidden bg-background">
      <Navbar onCta={fireCta} />

      {/* ───────────────────── HERO ───────────────────── */}
      <section
        className="hero-section relative min-h-[100svh] overflow-hidden pt-28 pb-20 sm:pt-24"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.8 0.16 235) 0%, oklch(0.88 0.12 220) 48%, oklch(0.96 0.07 95) 100%)",
        }}
      >
        {/* clouds — back depth layer */}
        <div className="depth-back pointer-events-none absolute inset-0">
          <Cloud className="cloud-1 pointer-parallax absolute left-[4%] top-[10%] w-32 opacity-95" data-depth="0.4" />
          <Cloud className="cloud-2 pointer-parallax absolute right-[6%] top-[16%] w-44 opacity-95" data-depth="0.6" />
          <Cloud className="cloud-3 pointer-parallax absolute left-[22%] top-[42%] w-28 opacity-80" data-depth="0.3" />
        </div>

        {/* interactive bubble ball-pit — tap to pop */}
        <div className="depth-mid pointer-events-none absolute inset-0">
          {Array.from({ length: 16 }).map((_, i) => (
            <span
              key={i}
              className="bubble poppable pointer-events-auto absolute rounded-full"
              style={{
                left: `${(i * 61) % 96}%`,
                top: `${(i * 43) % 88}%`,
                width: 22 + (i % 4) * 12,
                height: 22 + (i % 4) * 12,
                background: `radial-gradient(circle at 32% 30%, rgba(255,255,255,0.7), ${
                  BUBBLE_COLORS[i % BUBBLE_COLORS.length]
                })`,
                boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
                opacity: 0.92,
              }}
              aria-hidden
            />
          ))}
        </div>

        {/* sparkles */}
        {Array.from({ length: 16 }).map((_, i) => (
          <Twinkle
            key={i}
            className="sparkle-bit pointer-events-none absolute"
            color="var(--magic-yellow)"
            style={{
              left: `${(i * 53) % 100}%`,
              top: `${(i * 37) % 90}%`,
              width: 14 + (i % 3) * 8,
              height: 14 + (i % 3) * 8,
              opacity: 0.6,
            }}
          />
        ))}

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2">
          <div className="flex flex-col justify-center text-center lg:text-left">
            <div className="hero-badge mx-auto mb-6 inline-flex w-fit items-center gap-2 rounded-full border-2 border-foreground/10 bg-white px-4 py-2 text-sm font-bold text-magic-purple shadow-[0_4px_0_rgba(0,0,0,0.08)] lg:mx-0">
              <Wand2 className="h-4 w-4" />
              Lumea magică pentru cei mici
            </div>

            <h1 className="hero-title font-display text-5xl font-bold leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-7xl xl:text-8xl">
              Bun venit la{" "}
              <span className="text-magic-pink">Funtastic</span>{" "}
              <span className="text-magic-purple">Party</span>
              <span className="text-magic-orange">!</span>
            </h1>

            <p className="hero-sub mx-auto mt-6 max-w-xl text-lg leading-relaxed text-foreground/70 lg:mx-0">
              Un loc fermecat de joacă pentru copii, petreceri de neuitat, ateliere creative — și o cafenea cozy pentru
              părinți. Magia întâlnește distracția în inima Bucureștiului.
            </p>

            <div className="hero-cta mx-auto mt-8 flex flex-wrap items-center justify-center gap-4 lg:mx-0 lg:justify-start">
              <Button
                onClick={fireCta}
                size="lg"
                className="bouncy h-14 rounded-full bg-magic-pink px-8 text-base font-bold text-white shadow-[0_6px_0_oklch(0.5_0.24_5)] hover:bg-magic-pink"
              >
                <PartyPopper className="mr-2 h-5 w-5" />
                Rezervă petrecerea
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bouncy h-14 rounded-full border-2 border-foreground/15 bg-white px-8 text-base font-bold text-foreground shadow-[0_6px_0_rgba(0,0,0,0.08)] hover:bg-white"
              >
                <a href="#activitati">
                  <Sparkles className="mr-2 h-5 w-5 text-magic-purple" />
                  Descoperă activitățile
                </a>
              </Button>
            </div>

            <div className="hero-quick mx-auto mt-10 grid max-w-lg grid-cols-3 gap-3 lg:mx-0">
              {[
                { icon: Smile, label: "1-12 ani", color: "var(--magic-pink)" },
                { icon: Clock, label: "10:00–21:00", color: "var(--magic-blue)" },
                { icon: MapPin, label: "București", color: "var(--magic-mint)" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center gap-1 rounded-2xl bg-white/85 p-3 text-center shadow-sm backdrop-blur"
                >
                  <item.icon className="h-5 w-5" style={{ color: item.color }} />
                  <span className="text-xs font-bold text-foreground/80">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Animated SVG scene + fling-able toys */}
          <div className="hero-stage relative mx-auto flex aspect-square w-full max-w-md items-center justify-center sm:max-w-lg">
            <div
              className="rotate-slow absolute -top-6 right-2 h-40 w-40 rounded-full"
              style={{ background: "radial-gradient(circle, var(--magic-yellow) 36%, transparent 70%)", opacity: 0.5 }}
            />
            <HeroCastleScene className="magic-glow relative w-full rounded-[2.5rem]" />

            {/* draggable toys — drag & fling on touch */}
            <Balloon color="var(--magic-red)" className="drag-toy poppable absolute -left-2 top-6 w-14 cursor-grab active:cursor-grabbing" />
            <Block letter="A" color="var(--magic-blue)" className="drag-toy absolute -right-3 top-10 w-16 cursor-grab active:cursor-grabbing" />
            <Star color="var(--magic-yellow)" className="drag-toy absolute -bottom-2 left-6 w-12 cursor-grab active:cursor-grabbing animate-glow" />
            <Lollipop className="drag-toy absolute -right-4 bottom-8 w-12 cursor-grab active:cursor-grabbing" />

            <div className="absolute -left-6 top-1/2 flex h-20 w-20 items-center justify-center rounded-full bg-magic-pink text-white shadow-lg">
              <div className="text-center">
                <div className="text-xl font-black leading-none">100%</div>
                <div className="text-[10px] font-bold">FUN</div>
              </div>
            </div>
          </div>
        </div>

        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,80 C320,140 720,0 1440,60 L1440,120 L0,120 Z" fill="oklch(0.98 0.02 95)" />
        </svg>
      </section>

      {/* ───────────────────── MARQUEE ───────────────────── */}
      <section className="relative overflow-hidden border-y-4 border-foreground/10 bg-magic-yellow py-5">
        <div className="marquee-track flex w-max gap-12 whitespace-nowrap font-display text-2xl font-bold text-foreground sm:text-3xl">
          {Array.from({ length: 2 }).flatMap((_, group) =>
            ["PETRECERI MAGICE", "ATELIERE CREATIVE", "LOC DE JOACĂ", "CAFENEA COZY", "ZIUA TA SPECIALĂ", "DISTRACȚIE FĂRĂ LIMITE"].map(
              (text, i) => (
                <div key={`${group}-${i}`} className="flex items-center gap-12">
                  <span>{text}</span>
                  <Star className="h-7 w-7" color="var(--magic-pink)" />
                </div>
              ),
            ),
          )}
        </div>
      </section>

      {/* ───────────────────── ACTIVITIES ───────────────────── */}
      <section id="activitati" className="dotted-bg relative px-6 py-24">
        <Kite className="pointer-events-none absolute right-[6%] top-12 hidden w-16 animate-float md:block" />
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <span className="reveal-up inline-block rounded-full bg-magic-pink/15 px-4 py-1.5 text-sm font-bold text-magic-pink">
              Ce facem aici
            </span>
            <h2 className="reveal-up mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Activități <span className="rainbow-text">magice</span>
              <br />
              pentru fiecare zi
            </h2>
            <p className="reveal-up mx-auto mt-4 max-w-2xl text-lg text-foreground/70">
              De la jocuri sălbatice la ateliere creative, avem ceva special pentru fiecare copilăraș.
            </p>
          </div>

          <div className="activities-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((a) => (
              <ActivityCard key={a.title} {...a} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────── ABOUT / CASTLE ───────────────────── */}
      <section
        className="castle-section relative overflow-hidden px-6 py-24"
        style={{ background: "linear-gradient(180deg, oklch(0.96 0.07 95) 0%, oklch(0.85 0.16 308 / 0.4) 100%)" }}
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          {/* Illustrated SVG collage (no gray placeholder) */}
          <div className="relative">
            <div
              className="castle-img relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-[3rem] border-[6px] border-white shadow-2xl"
              style={{ background: "linear-gradient(180deg, oklch(0.86 0.13 230) 0%, oklch(0.93 0.12 150) 100%)" }}
            >
              <Rainbow className="absolute left-1/2 top-10 w-72 -translate-x-1/2" />
              <HeroCastleScene className="w-[78%]" />
              <Rocket className="absolute right-8 top-8 w-14 animate-bob" />
              <IceCream className="absolute bottom-8 left-8 w-14 animate-float" />
            </div>
            <div className="reveal-pop absolute -bottom-6 -left-6 rounded-3xl bg-magic-pink px-6 py-4 text-white shadow-xl">
              <div className="font-display text-3xl font-bold">5000+</div>
              <div className="text-xs font-bold uppercase tracking-wider">copii fericiți</div>
            </div>
            <Twinkle className="sparkle-bit absolute -right-4 -top-4 h-12 w-12" color="var(--magic-yellow)" />
          </div>

          <div>
            <span className="reveal-up inline-block rounded-full bg-magic-purple/15 px-4 py-1.5 text-sm font-bold text-magic-purple">
              Despre noi
            </span>
            <h2 className="reveal-up mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Un regat al <span className="text-magic-purple">imaginației</span>
            </h2>
            <p className="reveal-up mt-6 text-lg leading-relaxed text-foreground/75">
              La Funtastic Party transformăm fiecare zi într-o aventură. Avem un loc de joacă spectaculos cu castele,
              tobogane și piscine cu bile, ateliere creative săptămânale, dar și o cafenea cozy unde părinții pot savura
              o cafea bună în timp ce copiii se distrează.
            </p>

            <div className="reveal-up mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: PartyPopper, title: "Petreceri tematice", desc: "Personalizate complet" },
                { icon: Palette, title: "Ateliere creative", desc: "Săptămânal" },
                { icon: Coffee, title: "Cafenea pentru părinți", desc: "Cafea & deserturi" },
                { icon: Gamepad2, title: "Zonă de joacă", desc: "Sigură și curată" },
              ].map((item) => (
                <div key={item.title} className="bouncy flex gap-3 rounded-2xl border-2 border-foreground/10 bg-white p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-magic-yellow">
                    <item.icon className="h-6 w-6 text-foreground" />
                  </div>
                  <div>
                    <div className="font-bold">{item.title}</div>
                    <div className="text-sm text-foreground/60">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────── PARTIES (touch carousel) ───────────────────── */}
      <section id="petreceri" className="relative bg-background px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <span className="reveal-up inline-block rounded-full bg-magic-orange/20 px-4 py-1.5 text-sm font-bold text-magic-orange">
                Petreceri de neuitat
              </span>
              <h2 className="reveal-up mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Ziua ta <span className="magic-underline text-magic-pink">specială</span>,
                <br />
                magia noastră!
              </h2>
            </div>
            <p className="reveal-up text-lg text-foreground/70">
              Pachete personalizate pentru orice tematică — de la prințese și superoeroi la pirați și unicorni. Tu alegi
              tema, noi facem magia. <span className="font-bold text-magic-pink lg:hidden">Glisează →</span>
            </p>
          </div>

          {/* mobile: horizontal snap scroller · desktop: grid */}
          <div className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
            {parties.map((p, i) => (
              <PartyCard key={p.title} {...p} index={i} onCta={fireCta} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────── CAFE ───────────────────── */}
      <section
        id="cafenea"
        className="relative overflow-hidden px-6 py-24"
        style={{ background: "linear-gradient(180deg, oklch(0.92 0.13 168 / 0.35) 0%, oklch(0.96 0.07 95) 100%)" }}
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="reveal-up inline-block rounded-full bg-magic-mint/30 px-4 py-1.5 text-sm font-bold text-foreground">
              Pentru părinți
            </span>
            <h2 className="reveal-up mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              O pauză <span className="text-magic-mint">cozy</span> în timp ce ei se distrează
            </h2>
            <p className="reveal-up mt-6 text-lg leading-relaxed text-foreground/75">
              Cafenea cu specialty coffee, prăjituri de casă, mic-dejun servit toată ziua și WiFi rapid. Relaxează-te
              într-un colț liniștit în timp ce cei mici trăiesc aventuri.
            </p>

            <div className="reveal-up mt-8 flex flex-wrap gap-3">
              {["Specialty Coffee", "Bakery", "Deserturi", "Brunch", "Ceaiuri", "Smoothies"].map((tag) => (
                <span key={tag} className="rounded-full border-2 border-foreground/10 bg-white px-4 py-2 text-sm font-bold shadow-sm">
                  {tag}
                </span>
              ))}
            </div>

            <Button
              size="lg"
              className="bouncy mt-8 h-14 rounded-full bg-foreground px-8 text-base font-bold text-background shadow-[0_6px_0_oklch(0.15_0.08_280)] hover:bg-foreground"
            >
              <Coffee className="mr-2 h-5 w-5" />
              Vezi meniul
            </Button>
          </div>

          {/* photo slots kept here */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="reveal-pop relative aspect-[3/4] overflow-hidden rounded-[2rem] border-4 border-white bg-magic-orange/30 shadow-xl">
                <Image src="/placeholder.svg?height=400&width=300" alt="Cafea specialty" fill className="object-cover" />
              </div>
              <div className="reveal-pop relative mt-12 aspect-[3/4] overflow-hidden rounded-[2rem] border-4 border-white bg-magic-pink/20 shadow-xl">
                <Image src="/placeholder.svg?height=400&width=300" alt="Deserturi de casă" fill className="object-cover" />
              </div>
            </div>
            <IceCream className="sparkle-bit absolute -top-6 right-6 w-16" />
          </div>
        </div>
      </section>

      {/* ───────────────────── WORKSHOPS ───────────────────── */}
      <section id="ateliere" className="relative bg-background px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="reveal-up inline-block rounded-full bg-magic-blue/25 px-4 py-1.5 text-sm font-bold text-foreground">
              În fiecare săptămână
            </span>
            <h2 className="reveal-up mt-4 font-display text-4xl font-bold sm:text-5xl lg:text-6xl">
              Ateliere <span className="text-magic-blue">creative</span>
            </h2>
          </div>

          <div className="reveal-up overflow-hidden rounded-[2.5rem] border-4 border-foreground/10 bg-white shadow-xl">
            <div className="grid divide-y-2 divide-foreground/10 md:grid-cols-2 md:divide-x-2 md:divide-y-0 lg:grid-cols-4">
              {workshops.map((w, i) => (
                <div
                  key={w.day}
                  className="bouncy group p-8"
                  style={{ background: i % 2 === 0 ? "white" : "oklch(0.98 0.02 95)" }}
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-white" style={{ background: w.color }}>
                    <w.icon className="h-7 w-7" />
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-foreground/60">{w.day}</div>
                  <div className="mt-1 font-display text-2xl font-bold">{w.title}</div>
                  <div className="mt-3 text-sm text-foreground/65">{w.desc}</div>
                  <div className="mt-4 inline-block rounded-full bg-magic-yellow px-3 py-1 text-xs font-bold">{w.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────── GALLERY ───────────────────── */}
      <section className="bg-background px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="reveal-up font-display text-4xl font-bold sm:text-5xl lg:text-6xl">
              Momente <span className="rainbow-text">magice</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className={`reveal-pop bouncy relative overflow-hidden rounded-3xl border-4 border-white shadow-lg ${
                  i === 0 || i === 5 ? "row-span-2 aspect-[3/5]" : "aspect-square"
                }`}
                style={{
                  background: [
                    "var(--magic-pink)",
                    "var(--magic-yellow)",
                    "var(--magic-mint)",
                    "var(--magic-blue)",
                    "var(--magic-purple)",
                    "var(--magic-orange)",
                  ][i % 6],
                }}
              >
                <Image
                  src={`/placeholder.svg?height=400&width=400&query=happy%20kids%20playground%20${i}`}
                  alt={`Galerie ${i + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────── TESTIMONIALS ───────────────────── */}
      <section
        className="relative px-6 py-24"
        style={{ background: "linear-gradient(180deg, oklch(0.96 0.07 95) 0%, oklch(0.85 0.16 5 / 0.25) 100%)" }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="reveal-up inline-block rounded-full bg-white px-4 py-1.5 text-sm font-bold text-magic-pink shadow-sm">
              Ce spun părinții
            </span>
            <h2 className="reveal-up mt-4 font-display text-4xl font-bold sm:text-5xl lg:text-6xl">
              Magia se vede
              <br />
              în <span className="text-magic-pink">zâmbetele</span> lor
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="reveal-pop bouncy rounded-3xl border-4 border-white bg-white p-8 shadow-lg">
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} className="h-5 w-5 fill-magic-yellow text-magic-yellow" />
                  ))}
                </div>
                <p className="leading-relaxed text-foreground/80">{t.text}</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full font-bold text-white" style={{ background: t.color }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-bold">{t.name}</div>
                    <div className="text-xs text-foreground/60">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────── CTA / CONTACT ───────────────────── */}
      <section
        id="contact"
        className="relative overflow-hidden px-6 py-24"
        style={{ background: "linear-gradient(135deg, var(--magic-pink) 0%, var(--magic-purple) 100%)" }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0">
          <Bunting className="w-full" count={14} />
        </div>
        <div className="pointer-events-none absolute inset-0">
          <Cloud className="cloud-1 absolute left-[5%] top-[18%] w-32 opacity-40" />
          <Cloud className="cloud-2 absolute right-[10%] bottom-[20%] w-40 opacity-40" />
          {Array.from({ length: 10 }).map((_, i) => (
            <Twinkle
              key={i}
              className="sparkle-bit absolute"
              color="white"
              style={{ left: `${(i * 47) % 100}%`, top: `${15 + ((i * 31) % 80)}%`, width: 16 + (i % 3) * 8, height: 16 + (i % 3) * 8 }}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-5xl pt-10 text-center text-white">
          <h2 className="reveal-up font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
            Pregătit pentru
            <br />
            o aventură <span className="text-magic-yellow">magică</span>?
          </h2>
          <p className="reveal-up mx-auto mt-6 max-w-2xl text-lg opacity-90">
            Rezervă-ți locul, programează o petrecere sau vino pur și simplu să ne vizitezi. Te așteptăm cu zâmbete și
            surprize!
          </p>

          <div className="reveal-up mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-3">
            <a href="tel:0779228405" className="bouncy flex items-center justify-center gap-3 rounded-2xl bg-white p-5 text-foreground shadow-xl">
              <Phone className="h-6 w-6 text-magic-pink" />
              <div className="text-left">
                <div className="text-xs font-bold opacity-60">Sună acum</div>
                <div className="font-bold">0779 228 405</div>
              </div>
            </a>
            <a href="https://maps.google.com/?q=Str.+Străduinței+1A+București" target="_blank" rel="noreferrer" className="bouncy flex items-center justify-center gap-3 rounded-2xl bg-white p-5 text-foreground shadow-xl">
              <MapPin className="h-6 w-6 text-magic-pink" />
              <div className="text-left">
                <div className="text-xs font-bold opacity-60">Vino la noi</div>
                <div className="font-bold">Str. Străduinței 1A</div>
              </div>
            </a>
            <a href="https://www.facebook.com/people/Emva-Fun-Space/61586579947151/" target="_blank" rel="noreferrer" className="bouncy flex items-center justify-center gap-3 rounded-2xl bg-white p-5 text-foreground shadow-xl">
              <Mail className="h-6 w-6 text-magic-pink" />
              <div className="text-left">
                <div className="text-xs font-bold opacity-60">Scrie-ne</div>
                <div className="font-bold">DM Facebook</div>
              </div>
            </a>
          </div>

          <Button
            onClick={fireCta}
            size="lg"
            className="bouncy mt-10 h-16 rounded-full bg-magic-yellow px-10 text-lg font-black text-foreground shadow-[0_8px_0_rgba(0,0,0,0.2)] hover:bg-magic-yellow"
          >
            <PartyPopper className="mr-2 h-6 w-6" />
            REZERVĂ ACUM
          </Button>
        </div>
      </section>

      <Footer />

      {/* sticky mobile bottom action bar — thumb reachable */}
      <StickyCta onCta={fireCta} />
    </div>
  )
}

/* Navbar with working animated mobile menu */
function Navbar({ onCta }: { onCta: (e: React.MouseEvent<HTMLElement>) => void }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <>
      <nav className="fixed top-4 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2 rounded-full border-2 border-foreground/10 bg-white/85 px-4 py-3 shadow-lg backdrop-blur-md sm:px-5">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-magic-pink text-white">
              <Wand2 className="h-5 w-5" />
            </div>
            <span className="font-display text-xl font-bold">
              Funtastic<span className="text-magic-pink">.</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 text-sm font-bold text-foreground/70 transition hover:bg-magic-yellow hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <Button onClick={onCta} className="hidden h-10 rounded-full bg-magic-pink px-5 font-bold text-white hover:bg-magic-pink md:inline-flex">
            Rezervă
          </Button>

          {/* animated hamburger */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full bg-magic-pink text-white md:hidden"
            aria-label={open ? "Închide meniul" : "Deschide meniul"}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* full-screen mobile menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-3 px-8 transition-all duration-300 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        style={{ background: "linear-gradient(180deg, oklch(0.8 0.16 235) 0%, oklch(0.62 0.25 308) 100%)" }}
      >
        {NAV_LINKS.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="w-full max-w-xs rounded-full bg-white/95 py-4 text-center font-display text-2xl font-bold text-foreground shadow-lg transition-transform active:scale-95"
            style={{
              transform: open ? "translateY(0)" : "translateY(24px)",
              opacity: open ? 1 : 0,
              transitionDelay: `${open ? i * 60 + 80 : 0}ms`,
            }}
          >
            {l.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={(e) => {
            onCta(e)
            setOpen(false)
          }}
          className="mt-2 w-full max-w-xs rounded-full bg-magic-yellow py-4 text-center font-display text-2xl font-black text-foreground shadow-lg transition-transform active:scale-95"
          style={{ transform: open ? "translateY(0)" : "translateY(24px)", opacity: open ? 1 : 0, transitionDelay: open ? "440ms" : "0ms" }}
        >
          Rezervă acum
        </a>
      </div>
    </>
  )
}

function StickyCta({ onCta }: { onCta: (e: React.MouseEvent<HTMLElement>) => void }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t-2 border-foreground/10 bg-white/95 px-4 py-3 shadow-[0_-6px_20px_rgba(0,0,0,0.08)] backdrop-blur-md md:hidden">
      <a
        href="tel:0779228405"
        className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full border-2 border-foreground/15 bg-white font-bold text-foreground active:scale-95"
      >
        <Phone className="h-5 w-5 text-magic-pink" />
        Sună
      </a>
      <a
        href="#contact"
        onClick={onCta}
        className="flex h-12 flex-[1.4] items-center justify-center gap-2 rounded-full bg-magic-pink font-bold text-white shadow-[0_4px_0_oklch(0.5_0.24_5)] active:scale-95"
      >
        <PartyPopper className="h-5 w-5" />
        Rezervă petrecerea
      </a>
    </div>
  )
}

function Footer() {
  return (
    <footer className="bg-foreground px-6 pb-28 pt-16 text-background md:pb-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-magic-pink">
                <Wand2 className="h-5 w-5" />
              </div>
              <span className="font-display text-xl font-bold">Funtastic.</span>
            </div>
            <p className="mt-4 text-sm opacity-70">
              Locul unde imaginația prinde viață. Petreceri, ateliere și cafenea — totul într-un singur loc magic.
            </p>
            <div className="mt-4 flex gap-2">
              <a className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-magic-pink" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://www.facebook.com/people/Emva-Fun-Space/61586579947151/" target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-magic-pink" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <div className="font-bold">Explorează</div>
            <ul className="mt-4 space-y-2 text-sm opacity-80">
              <li><a href="#activitati">Activități</a></li>
              <li><a href="#petreceri">Petreceri</a></li>
              <li><a href="#ateliere">Ateliere creative</a></li>
              <li><a href="#cafenea">Cafenea</a></li>
            </ul>
          </div>

          <div>
            <div className="font-bold">Contact</div>
            <ul className="mt-4 space-y-2 text-sm opacity-80">
              <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0" /> Str. Străduinței 1A, București</li>
              <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0" /> 0779 228 405</li>
              <li className="flex gap-2"><Clock className="h-4 w-4 shrink-0" /> 10:00 – 21:00</li>
            </ul>
          </div>

          <div>
            <div className="font-bold">Newsletter magic</div>
            <p className="mt-4 text-sm opacity-70">Primește noutăți despre evenimente și ateliere.</p>
            <form className="mt-4 flex gap-2">
              <input
                type="email"
                placeholder="email@magic.ro"
                className="w-full rounded-full bg-white/10 px-4 py-2 text-sm placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-magic-pink"
              />
              <button type="button" className="rounded-full bg-magic-pink px-4 text-sm font-bold">Go!</button>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs opacity-60">
          © {new Date().getFullYear()} Funtastic Party. Toate drepturile rezervate.
        </div>
      </div>
    </footer>
  )
}

function ActivityCard({ icon: Icon, title, desc, color }: { icon: any; title: string; desc: string; color: string }) {
  return (
    <div
      className="activity-card bouncy group relative overflow-hidden rounded-[2rem] border-4 border-white p-8 shadow-lg"
      style={{ background: `linear-gradient(180deg, ${color}26 0%, white 60%)` }}
    >
      <div
        className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-md transition-transform group-hover:rotate-12 group-hover:scale-110"
        style={{ background: color }}
      >
        <Icon className="h-8 w-8" />
      </div>
      <h3 className="font-display text-2xl font-bold">{title}</h3>
      <p className="mt-3 leading-relaxed text-foreground/65">{desc}</p>
      <Twinkle className="absolute -right-2 -top-2 h-20 w-20 opacity-10" color={color} />
    </div>
  )
}

function PartyCard({
  title,
  price,
  features,
  color,
  emoji,
  index,
  onCta,
}: {
  title: string
  price: string
  features: string[]
  color: string
  emoji: string
  index: number
  onCta: (e: React.MouseEvent<HTMLElement>) => void
}) {
  const popular = index === 1
  return (
    <div
      className={`reveal-pop bouncy relative w-[82vw] shrink-0 snap-center overflow-hidden rounded-[2rem] border-4 ${
        popular ? "border-magic-pink magic-glow" : "border-white"
      } bg-white p-8 shadow-xl sm:w-[60vw] md:w-auto`}
    >
      {popular && (
        <div className="absolute right-4 top-4 rounded-full bg-magic-pink px-3 py-1 text-xs font-black uppercase text-white">
          Popular
        </div>
      )}
      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-3xl text-4xl" style={{ background: color }}>
        {emoji}
      </div>
      <h3 className="font-display text-3xl font-bold">{title}</h3>
      <div className="mt-4 flex items-baseline gap-1">
        <span className="font-display text-5xl font-bold" style={{ color }}>
          {price}
        </span>
        <span className="text-sm text-foreground/60">RON / pachet</span>
      </div>
      <ul className="mt-6 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex gap-2 text-sm">
            <Heart className="mt-0.5 h-4 w-4 shrink-0 fill-magic-pink text-magic-pink" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <Button onClick={onCta} className="mt-8 h-12 w-full rounded-full font-bold text-white" style={{ background: color }}>
        Alege pachetul
      </Button>
    </div>
  )
}

const activities = [
  { icon: Gamepad2, title: "Loc de joacă", desc: "Tobogane uriașe, piscine cu bile, castele moi și trasee de aventură pentru toate vârstele.", color: "var(--magic-pink)" },
  { icon: Palette, title: "Ateliere creative", desc: "Pictură, modelaj, slime, bijuterii — în fiecare săptămână o nouă aventură artistică.", color: "var(--magic-blue)" },
  { icon: Cake, title: "Petreceri tematice", desc: "Prințese, pirați, superoeroi sau unicorni — aniversări complet personalizate.", color: "var(--magic-orange)" },
  { icon: Music, title: "Disco kids", desc: "Lumini, baloane de săpun, dans și cele mai cool melodii pentru cei mici.", color: "var(--magic-purple)" },
  { icon: Wand2, title: "Spectacole magice", desc: "Magicieni, jongleri și animatori care aduc povestea la viață.", color: "var(--magic-mint)" },
  { icon: Coffee, title: "Cafenea cozy", desc: "Cafea bună, prăjituri de casă și un colț liniștit pentru părinți.", color: "var(--magic-orange)" },
]

const parties = [
  { title: "Mini Magic", price: "850", emoji: "🎈", color: "var(--magic-mint)", features: ["Până la 10 copii", "2 ore de joacă liberă", "Decor tematic basic", "Animator 1 oră"] },
  { title: "Super Party", price: "1450", emoji: "🎂", color: "var(--magic-pink)", features: ["Până la 20 copii", "3 ore complete", "Decor tematic premium", "Animator + magician", "Tort & meniu copii inclus"] },
  { title: "Royal Magic", price: "2200", emoji: "👑", color: "var(--magic-purple)", features: ["Până la 30 copii", "4 ore exclusiv", "Decor royal personalizat", "Animatori, magician, DJ", "Meniu complet & tort dedicat", "Foto & video cadou"] },
]

const workshops = [
  { day: "Luni", title: "Pictură pe pânză", desc: "Mici Picasso descoperă culorile.", icon: Palette, color: "var(--magic-pink)", time: "17:00–18:30" },
  { day: "Miercuri", title: "Slime & Senzorial", desc: "Experimente colorate și texturi haioase.", icon: Sparkles, color: "var(--magic-mint)", time: "17:00–18:30" },
  { day: "Vineri", title: "Cooking Kids", desc: "Prăjituri și pizza făcute de cei mici.", icon: Cake, color: "var(--magic-orange)", time: "17:00–18:30" },
  { day: "Sâmbătă", title: "Story & Magic", desc: "Povești interactive și mici trucuri magice.", icon: Wand2, color: "var(--magic-purple)", time: "11:00–12:30" },
]

const testimonials = [
  { name: "Andreea M.", role: "Mămică Sofia, 5 ani", text: "Cea mai frumoasă petrecere pe care a avut-o Sofia! Tot ce am cerut, plus surprize. Super recomand!", color: "var(--magic-pink)" },
  { name: "Răzvan P.", role: "Tătic David, 7 ani", text: "Locul perfect — copilul se distrează, iar eu mă bucur de o cafea bună. Atmosferă super primitoare.", color: "var(--magic-blue)" },
  { name: "Ioana T.", role: "Mămică Maia & Luca", text: "Atelierele creative sunt minunate! Copiii abia așteaptă fiecare săptămână. Mulțumim, echipă magică!", color: "var(--magic-purple)" },
]
