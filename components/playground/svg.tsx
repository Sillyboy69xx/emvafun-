import type { SVGProps } from "react"

/* ──────────────────────────────────────────────────────────────
   Bright, playful SVG art for the Funtastic Party site.
   Every shape accepts className/style passthrough so GSAP can
   target it. Colors lean on the brightened --magic-* tokens.
   ────────────────────────────────────────────────────────────── */

export function Balloon({
  className = "",
  color = "var(--magic-pink)",
  highlight = "rgba(255,255,255,0.55)",
  ...rest
}: SVGProps<SVGSVGElement> & { color?: string; highlight?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 110" fill="none" {...rest}>
      <ellipse cx="32" cy="34" rx="27" ry="32" fill={color} />
      <path d="M32 66 L26 76 H38 Z" fill={color} />
      <path
        d="M32 76 q-7 9 0 17 q7 8 0 17"
        stroke={color}
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="22" cy="22" rx="6.5" ry="9" fill={highlight} opacity="0.7" />
      <circle cx="26" cy="40" r="2.2" fill="rgba(255,255,255,0.35)" />
    </svg>
  )
}

export function Star({
  className = "",
  color = "var(--magic-yellow)",
  ...rest
}: SVGProps<SVGSVGElement> & { color?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill={color} {...rest}>
      <path d="M24 2 L30 18 L47 18 L33 28 L38 45 L24 35 L10 45 L15 28 L1 18 L18 18 Z" />
    </svg>
  )
}

/* 4-point twinkle / sparkle */
export function Twinkle({
  className = "",
  color = "var(--magic-yellow)",
  ...rest
}: SVGProps<SVGSVGElement> & { color?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill={color} {...rest}>
      <path d="M20 0 C22 14 26 18 40 20 C26 22 22 26 20 40 C18 26 14 22 0 20 C14 18 18 14 20 0 Z" />
    </svg>
  )
}

export function Cloud({ className = "", ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 200 100" fill="white" {...rest}>
      <ellipse cx="50" cy="60" rx="40" ry="30" />
      <ellipse cx="100" cy="50" rx="50" ry="40" />
      <ellipse cx="150" cy="60" rx="40" ry="30" />
      <ellipse cx="80" cy="70" rx="35" ry="25" />
      <ellipse cx="130" cy="70" rx="35" ry="25" />
    </svg>
  )
}

/* Toy building block with a letter */
export function Block({
  className = "",
  color = "var(--magic-blue)",
  letter = "A",
  ...rest
}: SVGProps<SVGSVGElement> & { color?: string; letter?: string }) {
  return (
    <svg className={className} viewBox="0 0 70 70" {...rest}>
      <rect x="6" y="6" width="58" height="58" rx="12" fill={color} />
      <rect x="6" y="6" width="58" height="58" rx="12" fill="white" opacity="0.12" />
      <rect x="12" y="12" width="46" height="46" rx="8" fill="white" opacity="0.92" />
      <text
        x="35"
        y="48"
        textAnchor="middle"
        fontFamily="var(--font-fredoka), system-ui, sans-serif"
        fontWeight="700"
        fontSize="34"
        fill={color}
      >
        {letter}
      </text>
    </svg>
  )
}

export function Rocket({ className = "", ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 60 100" fill="none" {...rest}>
      <path
        d="M30 4 C44 18 46 42 42 66 H18 C14 42 16 18 30 4 Z"
        fill="var(--magic-sky)"
      />
      <circle cx="30" cy="34" r="9" fill="white" />
      <circle cx="30" cy="34" r="5.5" fill="var(--magic-blue)" />
      <path d="M18 52 L6 66 L18 64 Z" fill="var(--magic-pink)" />
      <path d="M42 52 L54 66 L42 64 Z" fill="var(--magic-pink)" />
      <path
        d="M22 66 H38 L34 84 Q30 92 26 84 Z"
        fill="var(--magic-orange)"
        className="rocket-flame"
      />
      <path d="M27 70 H33 L31 80 Q30 84 29 80 Z" fill="var(--magic-yellow)" />
    </svg>
  )
}

export function Kite({ className = "", ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 80 120" fill="none" {...rest}>
      <path d="M40 4 L72 40 L40 76 L8 40 Z" fill="var(--magic-purple)" />
      <path d="M40 4 L40 76 M8 40 L72 40" stroke="white" strokeWidth="2.5" opacity="0.85" />
      <path d="M40 76 q-6 10 2 18 q8 8 0 18" stroke="var(--magic-pink)" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M36 96 l8 4 -8 4" stroke="var(--magic-yellow)" strokeWidth="3" fill="none" />
    </svg>
  )
}

export function IceCream({ className = "", ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 60 100" fill="none" {...rest}>
      <circle cx="30" cy="24" r="18" fill="var(--magic-pink)" />
      <circle cx="20" cy="30" r="13" fill="var(--magic-mint)" />
      <circle cx="40" cy="30" r="13" fill="var(--magic-yellow)" />
      <circle cx="30" cy="20" r="14" fill="var(--magic-purple)" />
      <path d="M14 40 H46 L30 92 Z" fill="var(--magic-orange)" />
      <path d="M20 48 L40 48 M22 58 L38 58 M26 68 L34 68" stroke="white" strokeWidth="2" opacity="0.5" />
      <circle cx="30" cy="10" r="3.5" fill="var(--magic-red)" />
    </svg>
  )
}

export function Lollipop({ className = "", ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 60 100" fill="none" {...rest}>
      <circle cx="30" cy="28" r="24" fill="var(--magic-pink)" />
      <path
        d="M30 28 m0 -24 a24 24 0 0 1 0 48 a18 18 0 0 0 0 -36 a12 12 0 0 1 0 24 a6 6 0 0 0 0 -12"
        fill="white"
        opacity="0.85"
      />
      <rect x="27" y="50" width="6" height="46" rx="3" fill="var(--magic-mint)" />
    </svg>
  )
}

export function Rainbow({ className = "", ...rest }: SVGProps<SVGSVGElement>) {
  const bands = [
    "var(--magic-pink)",
    "var(--magic-orange)",
    "var(--magic-yellow)",
    "var(--magic-lime)",
    "var(--magic-blue)",
    "var(--magic-purple)",
  ]
  return (
    <svg className={className} viewBox="0 0 220 120" fill="none" {...rest}>
      {bands.map((c, i) => (
        <path
          key={i}
          d={`M${10 + i * 14} 116 a${100 - i * 14} ${100 - i * 14} 0 0 1 ${
            (100 - i * 14) * 2
          } 0`}
          stroke={c}
          strokeWidth="11"
          fill="none"
          strokeLinecap="round"
        />
      ))}
    </svg>
  )
}

/* Triangle-flag party garland. Render at full width of its container. */
export function Bunting({ className = "", count = 12 }: { className?: string; count?: number }) {
  const colors = [
    "var(--magic-pink)",
    "var(--magic-yellow)",
    "var(--magic-mint)",
    "var(--magic-blue)",
    "var(--magic-purple)",
    "var(--magic-orange)",
  ]
  const w = 1200
  const step = w / count
  return (
    <svg
      className={className}
      viewBox={`0 0 ${w} 90`}
      preserveAspectRatio="none"
      fill="none"
    >
      <path
        d={`M0 14 Q${w / 2} 46 ${w} 14`}
        stroke="rgba(0,0,0,0.18)"
        strokeWidth="3"
        fill="none"
      />
      {Array.from({ length: count }).map((_, i) => {
        const x = i * step + step * 0.12
        const fw = step * 0.76
        const t = i / (count - 1)
        const dipY = 14 + Math.sin(Math.PI * t) * 28
        return (
          <path
            key={i}
            className="bunting-flag"
            d={`M${x} ${dipY} L${x + fw} ${dipY} L${x + fw / 2} ${dipY + 52} Z`}
            fill={colors[i % colors.length]}
            style={{ transformOrigin: `${x + fw / 2}px ${dipY}px` }}
          />
        )
      })}
    </svg>
  )
}

/* Smiley face badge */
export function Smiley({
  className = "",
  color = "var(--magic-yellow)",
  ...rest
}: SVGProps<SVGSVGElement> & { color?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 60" {...rest}>
      <circle cx="30" cy="30" r="28" fill={color} />
      <circle cx="21" cy="25" r="4" fill="var(--foreground)" />
      <circle cx="39" cy="25" r="4" fill="var(--foreground)" />
      <path d="M18 36 Q30 48 42 36" stroke="var(--foreground)" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  )
}

/* ──────────────────────────────────────────────────────────────
   The big animated hero scene: a magical castle on a hill, sun,
   floating balloons, fluttering flags and a waving star-mascot.
   GSAP hooks: .scene-sun .scene-cloud .scene-balloon .scene-flag
               .scene-mascot .scene-twinkle
   ────────────────────────────────────────────────────────────── */
export function HeroCastleScene({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 600 600"
      fill="none"
      role="img"
      aria-label="Castel magic cu baloane, soare și o mascotă stea zâmbitoare"
    >
      <defs>
        <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="oklch(0.82 0.15 235)" />
          <stop offset="1" stopColor="oklch(0.93 0.1 205)" />
        </linearGradient>
        <linearGradient id="hillG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="oklch(0.86 0.2 135)" />
          <stop offset="1" stopColor="oklch(0.74 0.2 150)" />
        </linearGradient>
        <linearGradient id="towerG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="oklch(0.95 0.04 320)" />
          <stop offset="1" stopColor="oklch(0.86 0.07 320)" />
        </linearGradient>
      </defs>

      {/* sky */}
      <rect x="0" y="0" width="600" height="600" rx="48" fill="url(#skyG)" />

      {/* sun */}
      <g className="scene-sun" style={{ transformOrigin: "120px 120px" }}>
        <circle cx="120" cy="120" r="46" fill="var(--magic-yellow)" />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2
          const x1 = 120 + Math.cos(a) * 56
          const y1 = 120 + Math.sin(a) * 56
          const x2 = 120 + Math.cos(a) * 74
          const y2 = 120 + Math.sin(a) * 74
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--magic-yellow)" strokeWidth="7" strokeLinecap="round" />
          )
        })}
      </g>

      {/* clouds */}
      <g className="scene-cloud" opacity="0.95">
        <ellipse cx="430" cy="120" rx="46" ry="26" fill="white" />
        <ellipse cx="468" cy="110" rx="38" ry="24" fill="white" />
        <ellipse cx="400" cy="112" rx="30" ry="20" fill="white" />
      </g>

      {/* hill */}
      <path d="M0 470 Q300 380 600 470 L600 600 L0 600 Z" fill="url(#hillG)" />
      <path d="M0 470 Q300 380 600 470" stroke="white" strokeWidth="3" opacity="0.25" fill="none" />

      {/* castle */}
      <g>
        {/* side towers */}
        <rect x="178" y="250" width="64" height="210" fill="url(#towerG)" />
        <rect x="358" y="250" width="64" height="210" fill="url(#towerG)" />
        {/* center keep */}
        <rect x="250" y="210" width="100" height="250" fill="url(#towerG)" />
        {/* battlements */}
        {[178, 198, 218].map((x) => <rect key={`l${x}`} x={x} y="238" width="14" height="16" fill="oklch(0.86 0.07 320)" />)}
        {[358, 378, 398].map((x) => <rect key={`r${x}`} x={x} y="238" width="14" height="16" fill="oklch(0.86 0.07 320)" />)}
        {/* tower roofs */}
        <path d="M170 250 L210 192 L250 250 Z" fill="var(--magic-pink)" />
        <path d="M350 250 L390 192 L430 250 Z" fill="var(--magic-pink)" />
        <path d="M244 210 L300 138 L356 210 Z" fill="var(--magic-purple)" />
        {/* flags */}
        <g className="scene-flag" style={{ transformOrigin: "210px 192px" }}>
          <line x1="210" y1="160" x2="210" y2="196" stroke="var(--foreground)" strokeWidth="3" />
          <path d="M210 162 L234 170 L210 178 Z" fill="var(--magic-yellow)" />
        </g>
        <g className="scene-flag" style={{ transformOrigin: "390px 192px" }}>
          <line x1="390" y1="160" x2="390" y2="196" stroke="var(--foreground)" strokeWidth="3" />
          <path d="M390 162 L414 170 L390 178 Z" fill="var(--magic-mint)" />
        </g>
        <g className="scene-flag" style={{ transformOrigin: "300px 138px" }}>
          <line x1="300" y1="100" x2="300" y2="142" stroke="var(--foreground)" strokeWidth="3.5" />
          <path d="M300 102 L330 112 L300 122 Z" fill="var(--magic-pink)" />
        </g>
        {/* door */}
        <path d="M280 460 V330 a20 20 0 0 1 40 0 V460 Z" fill="var(--magic-blue)" />
        <path d="M300 330 V460" stroke="white" strokeWidth="2" opacity="0.5" />
        {/* windows */}
        <circle cx="300" cy="250" r="12" fill="var(--magic-yellow)" />
        <rect x="200" y="300" width="20" height="30" rx="10" fill="var(--magic-yellow)" />
        <rect x="380" y="300" width="20" height="30" rx="10" fill="var(--magic-yellow)" />
      </g>

      {/* floating balloons — drawn inline so each group animates cleanly */}
      <g className="scene-balloon" style={{ transformOrigin: "60px 470px" }}>
        <ellipse cx="60" cy="450" rx="28" ry="34" fill="var(--magic-red)" />
        <path d="M60 484 q-6 11 0 22" stroke="var(--magic-red)" strokeWidth="2.6" fill="none" />
        <ellipse cx="52" cy="439" rx="6" ry="9" fill="white" opacity="0.6" />
      </g>
      <g className="scene-balloon" style={{ transformOrigin: "500px 380px" }}>
        <ellipse cx="500" cy="360" rx="26" ry="31" fill="var(--magic-orange)" />
        <path d="M500 391 q-6 10 0 20" stroke="var(--magic-orange)" strokeWidth="2.4" fill="none" />
        <ellipse cx="492" cy="350" rx="6" ry="9" fill="white" opacity="0.6" />
      </g>
      <g className="scene-balloon" style={{ transformOrigin: "92px 392px" }}>
        <ellipse cx="92" cy="372" rx="24" ry="29" fill="var(--magic-pink)" />
        <path d="M92 401 q-6 10 0 20" stroke="var(--magic-pink)" strokeWidth="2.4" fill="none" />
        <ellipse cx="85" cy="362" rx="5.5" ry="8" fill="white" opacity="0.6" />
      </g>
      <g className="scene-balloon" style={{ transformOrigin: "150px 320px" }}>
        <ellipse cx="150" cy="300" rx="20" ry="24" fill="var(--magic-purple)" />
        <path d="M150 324 q-5 8 0 16" stroke="var(--magic-purple)" strokeWidth="2" fill="none" />
        <ellipse cx="144" cy="292" rx="5" ry="7" fill="white" opacity="0.6" />
      </g>

      {/* star mascot waving */}
      <g className="scene-mascot" style={{ transformOrigin: "300px 510px" }}>
        <path
          d="M300 452 L316 492 L360 494 L326 520 L338 562 L300 538 L262 562 L274 520 L240 494 L284 492 Z"
          fill="var(--magic-yellow)"
        />
        <circle cx="290" cy="504" r="4.5" fill="var(--foreground)" />
        <circle cx="312" cy="504" r="4.5" fill="var(--foreground)" />
        <path d="M288 516 Q300 526 312 516" stroke="var(--foreground)" strokeWidth="3.4" fill="none" strokeLinecap="round" />
        <circle cx="280" cy="514" r="5" fill="var(--magic-pink)" opacity="0.5" />
        <circle cx="322" cy="514" r="5" fill="var(--magic-pink)" opacity="0.5" />
        {/* waving arm */}
        <g className="scene-wave" style={{ transformOrigin: "338px 506px" }}>
          <line x1="338" y1="506" x2="372" y2="486" stroke="var(--magic-yellow)" strokeWidth="9" strokeLinecap="round" />
          <circle cx="376" cy="484" r="9" fill="var(--magic-yellow)" />
        </g>
      </g>

      {/* twinkles */}
      <g className="scene-twinkle" fill="white">
        <path d="M180 150 C182 158 184 160 192 162 C184 164 182 166 180 174 C178 166 176 164 168 162 C176 160 178 158 180 150 Z" />
      </g>
      <g className="scene-twinkle" fill="white">
        <path d="M470 230 C472 238 474 240 482 242 C474 244 472 246 470 254 C468 246 466 244 458 242 C466 240 468 238 470 230 Z" />
      </g>
      <g className="scene-twinkle" fill="white">
        <path d="M120 300 C122 306 123 307 129 309 C123 311 122 312 120 318 C118 312 117 311 111 309 C117 307 118 306 120 300 Z" />
      </g>
    </svg>
  )
}
