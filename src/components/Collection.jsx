import { useScrollAnimation } from '../hooks/useScrollAnimation'

const RINGS = [
  {
    id: 1,
    name: 'Moonrise Band',
    era: 'Floral Scroll · c.1920',
    desc: 'A delicate floral band pressed from an early 20th-century rose-pattern spoon. Understated, elegant, timeless.',
    price: '$145',
    accent: 'olive',
    sizes: '4–12',
    svg: (
      <>
        <circle cx="80" cy="80" r="54" stroke="currentColor" strokeWidth="18" fill="none"/>
        <circle cx="80" cy="80" r="63" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.25"/>
        <circle cx="80" cy="80" r="44" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.25"/>
        <circle cx="80" cy="26" r="3" fill="currentColor" opacity="0.55"/>
        <circle cx="80" cy="134" r="3" fill="currentColor" opacity="0.55"/>
        <circle cx="26" cy="80" r="3" fill="currentColor" opacity="0.55"/>
        <circle cx="134" cy="80" r="3" fill="currentColor" opacity="0.55"/>
        <circle cx="42.4" cy="42.4" r="2" fill="currentColor" opacity="0.35"/>
        <circle cx="117.6" cy="42.4" r="2" fill="currentColor" opacity="0.35"/>
        <circle cx="42.4" cy="117.6" r="2" fill="currentColor" opacity="0.35"/>
        <circle cx="117.6" cy="117.6" r="2" fill="currentColor" opacity="0.35"/>
      </>
    ),
  },
  {
    id: 2,
    name: 'Constellation Ring',
    era: 'Star Motif · c.1885',
    desc: 'An ornate Victorian-era spoon transformed into a bold statement ring, featuring a raised six-point star at its crown.',
    price: '$185',
    accent: 'crimson',
    sizes: '4–12',
    svg: (
      <>
        <circle cx="80" cy="80" r="54" stroke="currentColor" strokeWidth="18" fill="none"/>
        <circle cx="80" cy="80" r="63" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.25"/>
        <circle cx="80" cy="80" r="44" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.25"/>
        <path d="M80 22 l4 12h12.5l-10.5 7.5 4 12L80 46l-10 7.5 4-12L64 34h12.5z" fill="currentColor" opacity="0.65"/>
      </>
    ),
  },
  {
    id: 3,
    name: 'Chattanooga Bloom',
    era: 'Tennessee Iris · c.1940',
    desc: 'Celebrating our home state with a Tennessee Iris pattern from the 1940s. A ring rooted in Southern heritage.',
    price: '$165',
    accent: 'olive',
    sizes: '5–11',
    svg: (
      <>
        <circle cx="80" cy="80" r="54" stroke="currentColor" strokeWidth="18" fill="none"/>
        <circle cx="80" cy="80" r="63" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.25"/>
        <circle cx="80" cy="80" r="44" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.25"/>
        <path d="M80 26 Q85 40 80 50 Q75 40 80 26Z" fill="currentColor" opacity="0.5"/>
        <path d="M80 26 Q90 35 88 48 Q78 40 80 26Z" fill="currentColor" opacity="0.35"/>
        <path d="M80 26 Q70 35 72 48 Q82 40 80 26Z" fill="currentColor" opacity="0.35"/>
        <circle cx="80" cy="55" r="3.5" fill="currentColor" opacity="0.6"/>
      </>
    ),
  },
  {
    id: 4,
    name: 'Heritage Scroll',
    era: 'Baroque Vine · c.1910',
    desc: 'A richly detailed baroque vine that winds elegantly around the finger — for those who love the weight of history.',
    price: '$175',
    accent: 'crimson',
    sizes: '4–13',
    svg: (
      <>
        <circle cx="80" cy="80" r="54" stroke="currentColor" strokeWidth="18" fill="none"/>
        <circle cx="80" cy="80" r="63" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.25"/>
        <circle cx="80" cy="80" r="44" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.25"/>
        <path d="M60 26 Q80 20 100 26 Q88 32 80 30 Q72 32 60 26Z" fill="currentColor" opacity="0.45"/>
        <path d="M63 30 Q80 37 97 30" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.4"/>
        <circle cx="80" cy="26" r="2.5" fill="currentColor" opacity="0.55"/>
      </>
    ),
  },
  {
    id: 5,
    name: 'Silver Creek',
    era: 'Hammered Texture · c.1930',
    desc: 'A minimalist hammered silver band with an organic, hand-forged texture. Modern sensibility, artisan soul.',
    price: '$125',
    accent: 'olive',
    sizes: '4–13',
    svg: (
      <>
        <circle cx="80" cy="80" r="54" stroke="currentColor" strokeWidth="19" fill="none" strokeDasharray="2 3.5" strokeLinecap="round"/>
        <circle cx="80" cy="80" r="63" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.2"/>
        <circle cx="80" cy="80" r="44" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.2"/>
      </>
    ),
  },
  {
    id: 6,
    name: 'Starfield',
    era: 'Multi-Star · c.1900',
    desc: 'A striking art nouveau spoon featuring a constellation of raised stars distributed across the full band.',
    price: '$195',
    accent: 'crimson',
    sizes: '5–12',
    svg: (
      <>
        <circle cx="80" cy="80" r="54" stroke="currentColor" strokeWidth="18" fill="none"/>
        <circle cx="80" cy="80" r="63" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.25"/>
        <circle cx="80" cy="80" r="44" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.25"/>
        <path d="M80 23 l2 6h6.3l-5.1 3.7 2 6L80 35.5l-5.2 3.2 2-6-5.1-3.7h6.3z" fill="currentColor" opacity="0.65"/>
        <path d="M107 46 l1.4 4.2h4.4l-3.6 2.6 1.4 4.2L107 54.8l-3.6 2.2 1.4-4.2-3.6-2.6h4.4z" fill="currentColor" opacity="0.45"/>
        <path d="M53 46 l1.4 4.2h4.4l-3.6 2.6 1.4 4.2L53 54.8l-3.6 2.2 1.4-4.2-3.6-2.6h4.4z" fill="currentColor" opacity="0.45"/>
      </>
    ),
  },
]

function RingCard({ ring, delay = 0 }) {
  const ref = useScrollAnimation()
  const isOlive = ring.accent === 'olive'

  return (
    <article
      ref={ref}
      className="animate-on-scroll group bg-cream overflow-hidden transition-shadow duration-500 hover:shadow-xl"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Ring image area */}
      <div className="aspect-square relative overflow-hidden bg-gradient-to-br from-cream to-bark/5 flex items-center justify-center cursor-pointer">
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'radial-gradient(circle, #2A1810 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
          aria-hidden="true"
        />

        {/* Ring SVG */}
        <div className={`transition-transform duration-500 group-hover:scale-105 ${isOlive ? 'text-olive' : 'text-crimson'}`}>
          <svg className="w-36 h-36" viewBox="0 0 160 160" fill="none">
            {ring.svg}
          </svg>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-bark/0 group-hover:bg-bark/5 transition-colors duration-400 flex items-end justify-center pb-5 opacity-0 group-hover:opacity-100">
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="font-body text-[10px] tracking-[0.28em] uppercase text-bark bg-cream/95 px-5 py-2.5 backdrop-blur-sm"
          >
            Inquire About This Ring
          </a>
        </div>
      </div>

      {/* Ring info */}
      <div className="p-6 border-t border-bark/6">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-display text-[1.2rem] text-bark leading-snug">{ring.name}</h3>
          <span className={`font-display text-[1.1rem] font-light flex-shrink-0 ml-3 ${isOlive ? 'text-olive' : 'text-crimson'}`}>
            {ring.price}
          </span>
        </div>
        <p className="font-body text-[10px] tracking-[0.28em] uppercase text-bark/35 mb-3">{ring.era}</p>
        <p className="font-body text-bark/55 text-[13px] leading-relaxed mb-4">{ring.desc}</p>
        <div className="flex items-center justify-between">
          <span className="font-body text-[11px] text-bark/35">Sizes {ring.sizes}</span>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className={`font-body text-[11px] tracking-[0.22em] uppercase transition-colors duration-200 group/link flex items-center gap-1 ${isOlive ? 'text-olive hover:text-bark' : 'text-crimson hover:text-bark'}`}
          >
            Inquire
            <span className="transition-transform duration-300 group-hover/link:translate-x-0.5">→</span>
          </a>
        </div>
      </div>
    </article>
  )
}

function AnimSection({ children, className = '', delay = 0 }) {
  const ref = useScrollAnimation()
  return (
    <div ref={ref} className={`animate-on-scroll ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export default function Collection() {
  return (
    <section
      id="collection"
      className="py-24 md:py-36 bg-warm-white"
      aria-labelledby="collection-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section header */}
        <div className="text-center mb-14 md:mb-18">
          <AnimSection>
            <span className="font-body text-[10px] tracking-[0.42em] uppercase text-olive">
              The Collection
            </span>
          </AnimSection>
          <AnimSection delay={100}>
            <h2
              id="collection-heading"
              className="font-display text-4xl md:text-5xl lg:text-6xl text-bark mt-4 leading-[1.1]"
            >
              Each One,<br /><em>One of a Kind</em>
            </h2>
          </AnimSection>
          <AnimSection delay={220}>
            <p className="font-body text-bark/55 mt-4 max-w-sm mx-auto text-[14px] leading-relaxed">
              All rings are sterling silver (.925). Available in sizes 4–13.
              Custom sizing available on request.
            </p>
          </AnimSection>
        </div>

        {/* Ring grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {RINGS.map((ring, i) => (
            <RingCard key={ring.id} ring={ring} delay={(i % 3) * 110 + 100} />
          ))}
        </div>

        {/* Custom orders panel */}
        <AnimSection delay={200}>
          <div className="mt-12 md:mt-16 bg-bark px-8 md:px-14 py-12 md:py-14 text-center">
            <svg className="w-8 h-8 text-olive/50 mx-auto mb-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l1.8 5.6H20l-4.8 3.5 1.8 5.6L12 13.2l-5 3.5 1.8-5.6L4 7.6h6.2z"/>
            </svg>
            <span className="font-body text-[10px] tracking-[0.42em] uppercase text-olive">
              Bespoke Service
            </span>
            <h3 className="font-display text-3xl md:text-4xl text-cream mt-3 mb-4 leading-snug">
              Have a family spoon?
            </h3>
            <p className="font-body text-cream/50 text-[14px] max-w-md mx-auto leading-relaxed mb-7">
              Bring us your grandmother&apos;s silver, a cherished heirloom, or your own
              vintage spoon. We&apos;ll transform it into a ring that carries your story forward.
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-block px-9 py-4 border border-olive/40 text-olive font-body text-[11px] tracking-[0.25em] uppercase hover:bg-olive hover:text-bark hover:border-olive transition-all duration-300"
            >
              Commission a Custom Ring
            </button>
          </div>
        </AnimSection>
      </div>
    </section>
  )
}
