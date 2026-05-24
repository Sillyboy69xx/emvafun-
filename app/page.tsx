"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Sparkles,
  Cake,
  Palette,
  Coffee,
  PartyPopper,
  Music,
  Star,
  Heart,
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Menu,
  Smile,
  Wand2,
  IceCream,
  Gamepad2,
} from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Page() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let ctx: any

    const init = async () => {
      const gsapModule = await import("gsap")
      const stModule = await import("gsap/ScrollTrigger")
      const gsap = gsapModule.gsap
      const ScrollTrigger = stModule.ScrollTrigger
      gsap.registerPlugin(ScrollTrigger)

      ctx = gsap.context(() => {
        const tl = gsap.timeline()
        tl.from(".hero-title span", {
          y: 120,
          opacity: 0,
          rotation: 12,
          stagger: 0.08,
          duration: 1,
          ease: "back.out(1.8)",
        })
          .from(".hero-sub", { y: 30, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.4")
          .from(".hero-cta > *", { y: 30, opacity: 0, stagger: 0.15, duration: 0.7, ease: "back.out(2)" }, "-=0.4")
          .from(".hero-badge", { scale: 0, rotation: -180, duration: 0.8, ease: "elastic.out(1, 0.5)" }, "-=0.6")

        gsap.to(".cloud-1", { x: 80, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut" })
        gsap.to(".cloud-2", { x: -100, duration: 10, repeat: -1, yoyo: true, ease: "sine.inOut" })
        gsap.to(".cloud-3", { x: 60, duration: 12, repeat: -1, yoyo: true, ease: "sine.inOut" })

        gsap.utils.toArray<HTMLElement>(".balloon").forEach((el, i) => {
          gsap.to(el, {
            y: -30,
            rotation: i % 2 === 0 ? 8 : -8,
            duration: 3 + i * 0.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          })
        })

        gsap.utils.toArray<HTMLElement>(".sparkle-bit").forEach((el, i) => {
          gsap.to(el, {
            scale: 1.4,
            opacity: 0.2,
            rotation: 360,
            duration: 1.5 + (i % 3) * 0.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * 0.2,
          })
        })

        gsap.utils.toArray<HTMLElement>(".reveal-up").forEach((el) => {
          gsap.from(el, {
            y: 80,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          })
        })

        gsap.utils.toArray<HTMLElement>(".reveal-pop").forEach((el, i) => {
          gsap.from(el, {
            scale: 0.5,
            opacity: 0,
            rotation: i % 2 === 0 ? -8 : 8,
            duration: 0.8,
            ease: "back.out(1.8)",
            scrollTrigger: { trigger: el, start: "top 90%" },
          })
        })

        gsap.from(".activity-card", {
          y: 100,
          opacity: 0,
          rotation: 6,
          stagger: 0.12,
          duration: 0.9,
          ease: "back.out(1.7)",
          scrollTrigger: { trigger: ".activities-grid", start: "top 80%" },
        })

        gsap.to(".marquee-track", { xPercent: -50, duration: 25, ease: "linear", repeat: -1 })

        gsap.to(".castle-img", {
          y: -60,
          scrollTrigger: {
            trigger: ".castle-section",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        })

        gsap.to(".rotate-slow", { rotation: 360, duration: 20, repeat: -1, ease: "linear" })
      }, heroRef)
    }

    init()
    return () => ctx?.revert()
  }, [])

  return (
    <div className="relative overflow-x-hidden bg-background">
      <Navbar />

      {/* HERO */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] overflow-hidden pt-24 pb-16"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.85 0.13 230) 0%, oklch(0.92 0.1 220) 50%, oklch(0.96 0.06 80) 100%)",
        }}
      >
        <div className="pointer-events-none absolute inset-0">
          <Cloud className="cloud-1 absolute left-[5%] top-[12%] w-32 opacity-90" />
          <Cloud className="cloud-2 absolute right-[8%] top-[18%] w-44 opacity-95" />
          <Cloud className="cloud-3 absolute left-[20%] top-[40%] w-28 opacity-80" />
          <Cloud className="cloud-1 absolute right-[20%] top-[55%] w-36 opacity-85" />
        </div>

        <div className="pointer-events-none absolute inset-0">
          <Balloon color="oklch(0.72 0.22 0)" className="balloon absolute left-[6%] bottom-[20%] w-16" />
          <Balloon color="oklch(0.88 0.18 95)" className="balloon absolute left-[15%] bottom-[35%] w-14" />
          <Balloon color="oklch(0.82 0.13 165)" className="balloon absolute right-[10%] bottom-[15%] w-20" />
          <Balloon color="oklch(0.65 0.2 310)" className="balloon absolute right-[20%] bottom-[40%] w-14" />
          <Balloon color="oklch(0.78 0.18 50)" className="balloon absolute left-[40%] top-[15%] w-12" />
        </div>

        {Array.from({ length: 18 }).map((_, i) => (
          <Sparkles
            key={i}
            className="sparkle-bit pointer-events-none absolute text-magic-yellow"
            style={{
              left: `${(i * 53) % 100}%`,
              top: `${(i * 37) % 90}%`,
              width: 14 + (i % 3) * 6,
              height: 14 + (i % 3) * 6,
              opacity: 0.5,
            }}
          />
        ))}

        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2 lg:gap-6">
          <div className="flex flex-col justify-center">
            <div className="hero-badge mb-6 inline-flex w-fit items-center gap-2 rounded-full border-2 border-foreground/10 bg-white px-4 py-2 text-sm font-bold text-magic-purple shadow-[0_4px_0_rgba(0,0,0,0.08)]">
              <Wand2 className="h-4 w-4" />
              Lumea magică pentru cei mici
            </div>

            <h1 className="hero-title font-display text-5xl font-bold leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-7xl xl:text-8xl">
              <span className="inline-block">Bun</span>{" "}
              <span className="inline-block">venit</span>{" "}
              <span className="inline-block">la</span>
              <br />
              <span className="inline-block magic-underline text-magic-pink">Emva</span>{" "}
              <span className="inline-block text-magic-purple">Fun Space</span>
              <span className="inline-block">&nbsp;</span>
              <span className="inline-block animate-wiggle text-magic-orange">!</span>
         
            </h1>

            <p className="hero-sub mt-6 max-w-xl text-lg leading-relaxed text-foreground/70">
              Un loc fermecat de joacă pentru copii, petreceri de neuitat, ateliere creative — și o cafenea cozy pentru
              părinți. Magia întâlnește distracția în inima Bucureștiului.
            </p>

            <div className="hero-cta mt-8 flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                className="bouncy h-14 rounded-full bg-magic-pink px-8 text-base font-bold text-white shadow-[0_6px_0_oklch(0.55_0.22_0)] hover:bg-magic-pink hover:shadow-[0_4px_0_oklch(0.55_0.22_0)]"
              >
                <PartyPopper className="mr-2 h-5 w-5" />
                Rezervă petrecerea
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bouncy h-14 rounded-full border-2 border-foreground/15 bg-white px-8 text-base font-bold text-foreground shadow-[0_6px_0_rgba(0,0,0,0.08)] hover:bg-white"
              >
                <Sparkles className="mr-2 h-5 w-5 text-magic-purple" />
                Descoperă activitățile
              </Button>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-3 gap-3">
              {[
                { icon: Smile, label: "1-12 ani", color: "oklch(0.72 0.22 0)" },
                { icon: Clock, label: "10:00–21:00", color: "oklch(0.72 0.16 230)" },
                { icon: MapPin, label: "București", color: "oklch(0.82 0.13 165)" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center gap-1 rounded-2xl bg-white/80 p-3 text-center shadow-sm backdrop-blur"
                >
                  <item.icon className="h-5 w-5" style={{ color: item.color }} />
                  <span className="text-xs font-bold text-foreground/80">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative animate-float">
              <div
                className="rotate-slow absolute -top-10 -right-10 h-40 w-40 rounded-full"
                style={{
                  background: "radial-gradient(circle, oklch(0.88 0.18 95) 40%, oklch(0.88 0.18 95 / 0) 70%)",
                }}
              />
              <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-[3rem] border-[6px] border-white bg-magic-yellow shadow-[0_20px_0_oklch(0.65_0.2_310_/_0.3)]">
                <Image
                  src="/1.jpeg"
                  alt="Copii fericiți la Funtastic Party"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -left-8 top-12 flex h-20 w-20 animate-wiggle items-center justify-center rounded-full bg-magic-pink text-white shadow-lg">
                <div className="text-center">
                  <div className="text-xl font-black leading-none">100%</div>
                  <div className="text-[10px] font-bold">FUN</div>
                </div>
              </div>
              <div className="absolute -right-6 bottom-16 flex h-24 w-24 animate-float items-center justify-center rounded-full bg-magic-mint text-foreground shadow-lg">
                <Star className="h-10 w-10 fill-magic-yellow text-magic-yellow" />
              </div>
            </div>
          </div>
        </div>

        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,80 C320,140 720,0 1440,60 L1440,120 L0,120 Z" fill="oklch(0.98 0.02 80)" />
        </svg>
      </section>

      {/* MARQUEE */}
      <section className="overflow-hidden border-y-4 border-foreground/10 bg-magic-yellow py-5">
        <div className="marquee-track flex w-max gap-12 whitespace-nowrap font-display text-3xl font-bold text-foreground">
          {Array.from({ length: 2 }).flatMap((_, group) =>
            ["PETRECERI MAGICE", "ATELIERE CREATIVE", "LOC DE JOACĂ", "CAFENEA COZY", "ZIUA TA SPECIALĂ", "DISTRACȚIE FĂRĂ LIMITE"].map(
              (text, i) => (
                <div key={`${group}-${i}`} className="flex items-center gap-12">
                  <span>{text}</span>
                  <Star className="h-8 w-8 fill-magic-pink text-magic-pink" />
                </div>
              ),
            ),
          )}
        </div>
      </section>

      {/* ACTIVITIES */}
      <section id="activitati" className="dotted-bg relative px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <span className="reveal-up inline-block rounded-full bg-magic-pink/15 px-4 py-1.5 text-sm font-bold text-magic-pink">
              Ce facem aici
            </span>
            <h2 className="reveal-up mt-4 font-display text-5xl font-bold tracking-tight sm:text-6xl">
              Activități <span className="text-magic-pink">magice</span>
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

      {/* CASTLE / ABOUT */}
      <section
        className="castle-section relative overflow-hidden px-6 py-24"
        style={{
          background: "linear-gradient(180deg, oklch(0.96 0.06 80) 0%, oklch(0.85 0.13 310 / 0.4) 100%)",
        }}
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <div className="castle-img relative aspect-[4/5] w-full overflow-hidden rounded-[3rem] border-[6px] border-white bg-magic-blue/30 shadow-2xl">
              <Image src="/2.jpeg" alt="Castelul magic Funtastic" fill className="object-cover" />
            </div>
            <div className="reveal-pop absolute -bottom-6 -left-6 rounded-3xl bg-magic-pink px-6 py-4 text-white shadow-xl">
              <div className="font-display text-3xl font-bold">5000+</div>
              <div className="text-xs font-bold uppercase tracking-wider">copii fericiți</div>
            </div>
            <Sparkles className="sparkle-bit absolute -top-4 -right-4 h-12 w-12 text-magic-yellow" />
          </div>

          <div>
            <span className="reveal-up inline-block rounded-full bg-magic-purple/15 px-4 py-1.5 text-sm font-bold text-magic-purple">
              Despre noi
            </span>
            <h2 className="reveal-up mt-4 font-display text-5xl font-bold leading-tight sm:text-6xl">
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

      {/* PARTIES */}
      <section id="petreceri" className="relative bg-background px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <span className="reveal-up inline-block rounded-full bg-magic-orange/20 px-4 py-1.5 text-sm font-bold text-magic-orange">
                Petreceri de neuitat
              </span>
              <h2 className="reveal-up mt-4 font-display text-5xl font-bold leading-tight sm:text-6xl">
                Ziua ta <span className="magic-underline text-magic-pink">specială</span>,
                <br />
                magia noastră!
              </h2>
            </div>
            <p className="reveal-up text-lg text-foreground/70">
              Pachete personalizate pentru orice tematică — de la prințese și superoeroi la pirați și unicorni. Tu alegi
              tema, noi facem magia.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {parties.map((p, i) => (
              <PartyCard key={p.title} {...p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CAFE */}
      <section
        id="cafenea"
        className="relative overflow-hidden px-6 py-24"
        style={{
          background: "linear-gradient(180deg, oklch(0.92 0.1 165 / 0.35) 0%, oklch(0.96 0.06 80) 100%)",
        }}
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="reveal-up inline-block rounded-full bg-magic-mint/30 px-4 py-1.5 text-sm font-bold text-foreground">
              Pentru părinți
            </span>
            <h2 className="reveal-up mt-4 font-display text-5xl font-bold leading-tight sm:text-6xl">
              O pauză <span className="text-magic-mint">cozy</span> în timp ce ei se distrează
            </h2>
            <p className="reveal-up mt-6 text-lg leading-relaxed text-foreground/75">
              Cafenea cu specialty coffee, prăjituri de casă, mic-dejun servit toată ziua și WiFi rapid. Relaxează-te
              într-un colț liniștit în timp ce cei mici trăiesc aventuri.
            </p>

            <div className="reveal-up mt-8 flex flex-wrap gap-3">
              {["Specialty Coffee", "Bakery", "Deserturi", "Brunch", "Ceaiuri", "Smoothies"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border-2 border-foreground/10 bg-white px-4 py-2 text-sm font-bold shadow-sm"
                >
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

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="reveal-pop relative aspect-[3/4] overflow-hidden rounded-[2rem] border-4 border-white bg-magic-orange/30 shadow-xl">
                <Image src="/placeholder.svg?height=400&width=300" alt="Cafea" fill className="object-cover" />
              </div>
              <div className="reveal-pop relative mt-12 aspect-[3/4] overflow-hidden rounded-[2rem] border-4 border-white bg-magic-pink/20 shadow-xl">
                <Image src="/placeholder.svg?height=400&width=300" alt="Deserturi" fill className="object-cover" />
              </div>
            </div>
            <IceCream className="sparkle-bit absolute -top-6 right-6 h-16 w-16 text-magic-pink" />
          </div>
        </div>
      </section>

      {/* WORKSHOPS */}
      <section id="ateliere" className="relative bg-background px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="reveal-up inline-block rounded-full bg-magic-blue/25 px-4 py-1.5 text-sm font-bold text-foreground">
              În fiecare săptămână
            </span>
            <h2 className="reveal-up mt-4 font-display text-5xl font-bold sm:text-6xl">
              Ateliere <span className="text-magic-blue">creative</span>
            </h2>
          </div>

          <div className="reveal-up overflow-hidden rounded-[2.5rem] border-4 border-foreground/10 bg-white shadow-xl">
            <div className="grid divide-y-2 divide-foreground/10 md:grid-cols-2 md:divide-x-2 md:divide-y-0 lg:grid-cols-4">
              {workshops.map((w, i) => (
                <div
                  key={w.day}
                  className="bouncy group p-8 transition-colors"
                  style={{ background: i % 2 === 0 ? "white" : "oklch(0.98 0.02 80)" }}
                >
                  <div
                    className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-white"
                    style={{ background: w.color }}
                  >
                    <w.icon className="h-7 w-7" />
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-foreground/60">{w.day}</div>
                  <div className="mt-1 font-display text-2xl font-bold">{w.title}</div>
                  <div className="mt-3 text-sm text-foreground/65">{w.desc}</div>
                  <div className="mt-4 inline-block rounded-full bg-magic-yellow px-3 py-1 text-xs font-bold">
                    {w.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-background px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="reveal-up font-display text-5xl font-bold sm:text-6xl">
              Momente <span className="text-magic-pink">magice</span>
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
                    "oklch(0.72 0.22 0)",
                    "oklch(0.88 0.18 95)",
                    "oklch(0.82 0.13 165)",
                    "oklch(0.72 0.16 230)",
                    "oklch(0.65 0.2 310)",
                    "oklch(0.78 0.18 50)",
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

      {/* TESTIMONIALS */}
      <section
        className="relative px-6 py-24"
        style={{
          background: "linear-gradient(180deg, oklch(0.96 0.06 80) 0%, oklch(0.85 0.13 0 / 0.25) 100%)",
        }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="reveal-up inline-block rounded-full bg-white px-4 py-1.5 text-sm font-bold text-magic-pink shadow-sm">
              Ce spun părinții
            </span>
            <h2 className="reveal-up mt-4 font-display text-5xl font-bold sm:text-6xl">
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
                    <Star key={i} className="h-5 w-5 fill-magic-yellow text-magic-yellow" />
                  ))}
                </div>
                <p className="leading-relaxed text-foreground/80">{t.text}</p>
                <div className="mt-6 flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full font-bold text-white"
                    style={{ background: t.color }}
                  >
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

      {/* CTA / CONTACT */}
      <section
        id="contact"
        className="relative overflow-hidden px-6 py-24"
        style={{
          background: "linear-gradient(135deg, oklch(0.72 0.22 0) 0%, oklch(0.65 0.2 310) 100%)",
        }}
      >
        <div className="pointer-events-none absolute inset-0">
          <Cloud className="cloud-1 absolute left-[5%] top-[15%] w-32 opacity-50" />
          <Cloud className="cloud-2 absolute right-[10%] bottom-[20%] w-40 opacity-50" />
          {Array.from({ length: 12 }).map((_, i) => (
            <Sparkles
              key={i}
              className="sparkle-bit absolute text-white"
              style={{
                left: `${(i * 47) % 100}%`,
                top: `${(i * 31) % 100}%`,
                width: 16 + (i % 3) * 8,
                height: 16 + (i % 3) * 8,
              }}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-5xl text-center text-white">
          <h2 className="reveal-up font-display text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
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
            <a href="https://maps.google.com" className="bouncy flex items-center justify-center gap-3 rounded-2xl bg-white p-5 text-foreground shadow-xl">
              <MapPin className="h-6 w-6 text-magic-pink" />
              <div className="text-left">
                <div className="text-xs font-bold opacity-60">Vino la noi</div>
                <div className="font-bold">Str. Străduinței 1A</div>
              </div>
            </a>
            <a href="mailto:hello@funtasticparty.ro" className="bouncy flex items-center justify-center gap-3 rounded-2xl bg-white p-5 text-foreground shadow-xl">
              <Mail className="h-6 w-6 text-magic-pink" />
              <div className="text-left">
                <div className="text-xs font-bold opacity-60">Scrie-ne</div>
                <div className="font-bold">DM Instagram</div>
              </div>
            </a>
          </div>

          <Button
            size="lg"
            className="bouncy mt-10 h-16 rounded-full bg-magic-yellow px-10 text-lg font-black text-foreground shadow-[0_8px_0_rgba(0,0,0,0.2)] hover:bg-magic-yellow"
          >
            <PartyPopper className="mr-2 h-6 w-6" />
            REZERVĂ ACUM
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}

function Navbar() {
  return (
    <nav className="fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 rounded-full border-2 border-foreground/10 bg-white/85 px-5 py-3 shadow-lg backdrop-blur-md">
      <div className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-magic-pink text-white">
            <Wand2 className="h-5 w-5" />
          </div>
          <span className="font-display text-xl font-bold">
            Funtastic<span className="text-magic-pink">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {[
            { href: "#activitati", label: "Activități" },
            { href: "#petreceri", label: "Petreceri" },
            { href: "#ateliere", label: "Ateliere" },
            { href: "#cafenea", label: "Cafenea" },
            { href: "#contact", label: "Contact" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm font-bold text-foreground/70 transition hover:bg-magic-yellow hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <Button className="hidden h-10 rounded-full bg-magic-pink px-5 font-bold text-white hover:bg-magic-pink md:inline-flex">
          Rezervă
        </Button>
        <button className="md:hidden" aria-label="Meniu">
          <Menu className="h-6 w-6" />
        </button>
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="bg-foreground px-6 py-16 text-background">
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
              <a className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-magic-pink" aria-label="Facebook">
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
              <button className="rounded-full bg-magic-pink px-4 text-sm font-bold">Go!</button>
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

function ActivityCard({
  icon: Icon,
  title,
  desc,
  color,
}: {
  icon: any
  title: string
  desc: string
  color: string
}) {
  return (
    <div
      className="activity-card bouncy group relative overflow-hidden rounded-[2rem] border-4 border-white p-8 shadow-lg"
      style={{ background: `linear-gradient(180deg, ${color}20 0%, white 60%)` }}
    >
      <div
        className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-md transition-transform group-hover:rotate-12 group-hover:scale-110"
        style={{ background: color }}
      >
        <Icon className="h-8 w-8" />
      </div>
      <h3 className="font-display text-2xl font-bold">{title}</h3>
      <p className="mt-3 leading-relaxed text-foreground/65">{desc}</p>
      <Sparkles className="absolute -right-2 -top-2 h-20 w-20 text-foreground/5 transition-transform group-hover:rotate-45" />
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
}: {
  title: string
  price: string
  features: string[]
  color: string
  emoji: string
  index: number
}) {
  const popular = index === 1
  return (
    <div
      className={`reveal-pop bouncy relative overflow-hidden rounded-[2rem] border-4 ${
        popular ? "border-magic-pink" : "border-white"
      } bg-white p-8 shadow-xl`}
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
      <Button className="mt-8 h-12 w-full rounded-full font-bold text-white" style={{ background: color }}>
        Alege pachetul
      </Button>
    </div>
  )
}

function Cloud({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 100" fill="white">
      <ellipse cx="50" cy="60" rx="40" ry="30" />
      <ellipse cx="100" cy="50" rx="50" ry="40" />
      <ellipse cx="150" cy="60" rx="40" ry="30" />
      <ellipse cx="80" cy="70" rx="35" ry="25" />
      <ellipse cx="130" cy="70" rx="35" ry="25" />
    </svg>
  )
}

function Balloon({ className = "", color }: { className?: string; color: string }) {
  return (
    <svg className={className} viewBox="0 0 60 100">
      <ellipse cx="30" cy="30" rx="25" ry="30" fill={color} />
      <ellipse cx="22" cy="22" rx="6" ry="8" fill="white" opacity="0.4" />
      <path d="M30 60 Q28 70 32 80 Q28 90 30 100" stroke={color} strokeWidth="1.5" fill="none" />
    </svg>
  )
}

const activities = [
  {
    icon: Gamepad2,
    title: "Loc de joacă",
    desc: "Tobogane uriașe, piscine cu bile, castele moi și trasee de aventură pentru toate vârstele.",
    color: "oklch(0.72 0.22 0)",
  },
  {
    icon: Palette,
    title: "Ateliere creative",
    desc: "Pictură, modelaj, slime, bijuterii — în fiecare săptămână o nouă aventură artistică.",
    color: "oklch(0.72 0.16 230)",
  },
  {
    icon: Cake,
    title: "Petreceri tematice",
    desc: "Prințese, pirați, superoeroi sau unicorni — aniversări complet personalizate.",
    color: "oklch(0.78 0.18 50)",
  },
  {
    icon: Music,
    title: "Disco kids",
    desc: "Lumini, baloane de săpun, dans și cele mai cool melodii pentru cei mici.",
    color: "oklch(0.65 0.2 310)",
  },
  {
    icon: Wand2,
    title: "Spectacole magice",
    desc: "Magicieni, jongleri și animatori care aduc povestea la viață.",
    color: "oklch(0.82 0.13 165)",
  },
  {
    icon: Coffee,
    title: "Cafenea cozy",
    desc: "Cafea bună, prăjituri de casă și un colț liniștit pentru părinți.",
    color: "oklch(0.78 0.18 50)",
  },
]

const parties = [
  {
    title: "Mini Magic",
    price: "850",
    emoji: "🎈",
    color: "oklch(0.82 0.13 165)",
    features: ["Până la 10 copii", "2 ore de joacă liberă", "Decor tematic basic", "Animator 1 oră"],
  },
  {
    title: "Super Party",
    price: "1450",
    emoji: "🎂",
    color: "oklch(0.72 0.22 0)",
    features: [
      "Până la 20 copii",
      "3 ore complete",
      "Decor tematic premium",
      "Animator + magician",
      "Tort & meniu copii inclus",
    ],
  },
  {
    title: "Royal Magic",
    price: "2200",
    emoji: "👑",
    color: "oklch(0.65 0.2 310)",
    features: [
      "Până la 30 copii",
      "4 ore exclusiv",
      "Decor royal personalizat",
      "Animatori, magician, DJ",
      "Meniu complet & tort dedicat",
      "Foto & video cadou",
    ],
  },
]

const workshops = [
  { day: "Luni", title: "Pictură pe pânză", desc: "Mici Picasso descoperă culorile.", icon: Palette, color: "oklch(0.72 0.22 0)", time: "17:00–18:30" },
  { day: "Miercuri", title: "Slime & Senzorial", desc: "Experimente colorate și texturi haioase.", icon: Sparkles, color: "oklch(0.82 0.13 165)", time: "17:00–18:30" },
  { day: "Vineri", title: "Cooking Kids", desc: "Prăjituri și pizza făcute de cei mici.", icon: Cake, color: "oklch(0.78 0.18 50)", time: "17:00–18:30" },
  { day: "Sâmbătă", title: "Story & Magic", desc: "Povești interactive și mici trucuri magice.", icon: Wand2, color: "oklch(0.65 0.2 310)", time: "11:00–12:30" },
]

const testimonials = [
  {
    name: "Andreea M.",
    role: "Mămică Sofia, 5 ani",
    text: "Cea mai frumoasă petrecere pe care a avut-o Sofia! Tot ce am cerut, plus surprize. Super recomand!",
    color: "oklch(0.72 0.22 0)",
  },
  {
    name: "Răzvan P.",
    role: "Tătic David, 7 ani",
    text: "Locul perfect — copilul se distrează, iar eu mă bucur de o cafea bună. Atmosferă super primitoare.",
    color: "oklch(0.72 0.16 230)",
  },
  {
    name: "Ioana T.",
    role: "Mămică Maia & Luca",
    text: "Atelierele creative sunt minunate! Copiii abia așteaptă fiecare săptămână. Mulțumim, echipă magică!",
    color: "oklch(0.65 0.2 310)",
  },
]
