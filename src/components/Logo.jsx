/**
 * SVG Logo — Silver Star Ring Co.
 * Faithfully recreates the brand mark: arched "SILVER" / "STAR" in
 * Cormorant Garamond italic (olive), rounded-rect star emblem (crimson),
 * "EST 2026" and "RING CO" in Jost (olive).
 *
 * Props:
 *   className  — extra Tailwind / CSS classes on the <svg>
 *   width      — explicit width (height scales proportionally if omitted)
 *   light      — boolean, swaps olive→cream & crimson→cream for dark bgs
 */
export default function Logo({ className = '', width, light = false }) {
  const olive   = light ? '#F3EBD8' : '#8B9A2A'
  const crimson = light ? '#F3EBD8' : '#8B1C1C'
  const cream   = '#F3EBD8'

  const svgProps = {
    viewBox: '0 0 400 460',
    xmlns:   'http://www.w3.org/2000/svg',
    className,
    ...(width ? { width, height: Math.round(width * 460 / 400) } : {}),
  }

  return (
    <svg {...svgProps} aria-label="Silver Star Ring Co." role="img">
      <defs>
        {/* Arc path for "SILVER" text */}
        <path id="ssr-arc" d="M 18,188 A 560,560 0 0,0 382,188" />
      </defs>

      {/* EST 2026 */}
      <text
        fontFamily="Jost, sans-serif"
        fontSize="20"
        fontWeight="400"
        letterSpacing="5"
        fill={olive}
        textAnchor="middle"
        x="200"
        y="68"
      >
        EST 2026
      </text>

      {/* SILVER — arched */}
      <text
        fontFamily="Cormorant Garamond, serif"
        fontSize="96"
        fontStyle="italic"
        fontWeight="500"
        fill={olive}
        textAnchor="middle"
      >
        <textPath href="#ssr-arc" startOffset="50%">
          SILVER
        </textPath>
      </text>

      {/* Star emblem — rounded rect border */}
      <rect
        x="148" y="208"
        width="104" height="104"
        rx="14" ry="14"
        fill="none"
        stroke={crimson}
        strokeWidth="6"
      />

      {/* 8-pointed star */}
      <polygon
        points="200,218 207,238 228,238 213,251 219,272 200,260 181,272 187,251 172,238 193,238"
        fill={crimson}
      />

      {/* Center oval cutout */}
      <ellipse cx="200" cy="248" rx="9" ry="11" fill={cream} />

      {/* STAR */}
      <text
        fontFamily="Cormorant Garamond, serif"
        fontSize="96"
        fontStyle="italic"
        fontWeight="500"
        fill={olive}
        textAnchor="middle"
        x="200"
        y="390"
      >
        STAR
      </text>

      {/* RING CO */}
      <text
        fontFamily="Jost, sans-serif"
        fontSize="20"
        fontWeight="400"
        letterSpacing="5"
        fill={olive}
        textAnchor="middle"
        x="200"
        y="436"
      >
        RING CO
      </text>
    </svg>
  )
}
