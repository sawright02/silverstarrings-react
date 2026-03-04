import { useScrollAnimation } from '../hooks/useScrollAnimation'

/* ── Spoon-to-ring SVG illustration ── */
function SpoonRingIllustration() {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Spoon handle */}
      <line x1="100" y1="30" x2="100" y2="120" stroke="#8B9A2A" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="100" cy="28" rx="18" ry="22" stroke="#8B9A2A" strokeWidth="4" fill="none" />
      {/* Arrow */}
      <path d="M100 130 L100 148 M95 143 L100 148 L105 143" stroke="#8B1C1C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Ring */}
      <circle cx="100" cy="168" r="22" stroke="#8B9A2A" strokeWidth="8" />
      <circle cx="100" cy="168" r="30" stroke="#8B9A2A" strokeWidth="0.8" opacity="0.3" />
      <circle cx="100" cy="168" r="14" stroke="#8B9A2A" strokeWidth="0.8" opacity="0.3" />
    </svg>
  )
}

function AnimSection({ children, className = '', variant = '' }) {
  const ref = useScrollAnimation()
  return (
    <div
      ref={ref}
      className={`animate-on-scroll ${variant} ${className}`}
    >
      {children}
    </div>
  )
}

export default function Story() {
  return (
    <section
      id="story"
      className="py-24 md:py-36 bg-cream overflow-hidden"
      aria-labelledby="story-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── Left: illustration ── */}
          <AnimSection variant="fade-left">
            <div className="relative">
              {/* Offset decorative border */}
              <div
                className="absolute -top-4 -left-4 w-full h-full border border-olive/20"
                aria-hidden="true"
              />
              {/* Image / illustration block */}
              <div className="relative bg-gradient-to-br from-bark/5 to-bark/10 aspect-[4/5] flex items-center justify-center overflow-hidden">
                {/* Dot grid */}
                <div
                  className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage: 'radial-gradient(circle, #2A1810 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                  aria-hidden="true"
                />
                <div className="w-48 h-48 text-olive">
                  <SpoonRingIllustration />
                </div>
                {/* Floating stat card */}
                <div className="absolute bottom-6 right-6 bg-olive text-cream px-5 py-3 shadow-lg">
                  <p className="font-body text-[9px] tracking-[0.35em] uppercase opacity-70 mb-0.5">Certified</p>
                  <p className="font-display text-lg italic">100% Sterling Silver</p>
                </div>
              </div>
            </div>
          </AnimSection>

          {/* ── Right: copy ── */}
          <div className="space-y-6">
            <AnimSection>
              <span className="font-body text-[10px] tracking-[0.42em] uppercase text-olive">
                Our Story
              </span>
            </AnimSection>

            <AnimSection>
              <h2
                id="story-heading"
                className="font-display text-4xl md:text-5xl lg:text-[3.2rem] text-bark leading-[1.1] mt-3"
              >
                Born from Silver<br />
                <em>&amp; Story</em>
              </h2>
            </AnimSection>

            <AnimSection>
              <p className="font-body text-bark/60 text-[14px] leading-relaxed">
                It started with a drawer full of tarnished silver spoons and a
                question: <em>what if these could live again?</em> Each spoon in our
                collection carries decades of family dinners, holiday tables, and quiet
                mornings — histories too precious to let vanish in an estate sale.
              </p>
            </AnimSection>

            <AnimSection>
              <p className="font-body text-bark/60 text-[14px] leading-relaxed">
                We source sterling silver flatware from estate sales, antique markets, and
                family donations across Tennessee. With hand tools and patience, each
                piece is reformed into a wearable ring — retaining the original
                engravings, flourishes, and patina wherever possible.
              </p>
            </AnimSection>

            {/* Pull quote */}
            <AnimSection>
              <blockquote className="border-l-2 border-crimson pl-5 py-1 my-6">
                <p className="font-display text-xl md:text-2xl text-bark italic leading-snug">
                  "Every ring we make holds a story that deserves to keep
                  being worn, not forgotten."
                </p>
              </blockquote>
            </AnimSection>

            <AnimSection>
              <p className="font-body text-bark/60 text-[14px] leading-relaxed">
                Based in Chattanooga, TN, Silver Star Rings is a one-person studio
                dedicated to slow craft, honest materials, and the belief that the
                most meaningful jewelry shouldn't need to be bought new.
              </p>
            </AnimSection>

            {/* Stats */}
            <AnimSection>
              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-bark/8">
                {[
                  { num: 'Est.', sub: '2026' },
                  { num: '100+', sub: 'Rings Made' },
                  { num: '∞',    sub: 'Stories Kept' },
                ].map(({ num, sub }) => (
                  <div key={sub} className="text-center">
                    <p className="font-display text-2xl md:text-3xl text-crimson">{num}</p>
                    <p className="font-body text-[10px] tracking-[0.2em] uppercase text-bark/40 mt-1">{sub}</p>
                  </div>
                ))}
              </div>
            </AnimSection>

            <AnimSection>
              <button
                onClick={() => document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 font-body text-[11px] tracking-[0.22em] uppercase text-olive hover:text-bark transition-colors duration-200 group"
              >
                See how it&apos;s made
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
            </AnimSection>
          </div>
        </div>
      </div>
    </section>
  )
}
