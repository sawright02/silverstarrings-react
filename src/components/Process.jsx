import { useScrollAnimation } from '../hooks/useScrollAnimation'

const STEPS = [
  {
    num: '01',
    title: 'Source & Select',
    desc: 'We hunt estate sales, antique markets, and family donations across Tennessee for sterling silver flatware with character and history.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    ),
  },
  {
    num: '02',
    title: 'Design & Plan',
    desc: 'Each spoon is studied for its engravings, pattern, and weight. We sketch the ring design to honor the silver\'s original character.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
    ),
  },
  {
    num: '03',
    title: 'Cut & Shape',
    desc: 'Using jeweler\'s saws, mandrels, and hand files, the spoon handle is cut, annealed, and carefully formed into a ring blank.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
    ),
  },
  {
    num: '04',
    title: 'Polish & Refine',
    desc: 'The ring is polished to a bright or brushed finish, sized precisely, and inspected under magnification for flaws.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    ),
  },
  {
    num: '05',
    title: 'Inspect & Ship',
    desc: 'Each finished ring is stamped .925, wrapped in tissue, placed in a keepsake box, and shipped with its provenance card.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    ),
  },
]

function AnimSection({ children, className = '', delay = 0 }) {
  const ref = useScrollAnimation()
  return (
    <div
      ref={ref}
      className={`animate-on-scroll ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default function Process() {
  return (
    <section
      id="process"
      className="py-24 md:py-36 bg-bark text-cream overflow-hidden"
      aria-labelledby="process-heading"
    >
      {/* Marquee band */}
      <div
        className="overflow-hidden border-t border-b border-olive/15 py-3 mb-16 md:mb-20"
        aria-hidden="true"
      >
        <div className="marquee-track whitespace-nowrap select-none">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="font-body text-[10px] tracking-[0.38em] uppercase text-olive/40 mx-8">
              Sterling Silver · Handcrafted in Chattanooga · Est. 2026 · Spoon to Ring ·
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <AnimSection>
            <span className="font-body text-[10px] tracking-[0.42em] uppercase text-olive/60">
              The Craft
            </span>
          </AnimSection>
          <AnimSection delay={100}>
            <h2
              id="process-heading"
              className="font-display text-4xl md:text-5xl lg:text-6xl text-cream mt-4 leading-[1.1]"
            >
              From Spoon<br />
              <em className="text-olive">to Ring</em>
            </h2>
          </AnimSection>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div
            className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-olive/12"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-6">
            {STEPS.map((step, i) => (
              <AnimSection key={step.num} delay={i * 100 + 100}>
                <div className="relative text-center lg:text-left group">
                  {/* Icon circle */}
                  <div className="relative inline-flex lg:flex items-center justify-center w-24 h-24 rounded-full border border-olive/20 bg-bark group-hover:border-olive/40 transition-colors duration-300 mb-5 mx-auto lg:mx-0">
                    <svg
                      className="w-8 h-8 text-olive/70"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      {step.icon}
                    </svg>
                    {/* Step number badge */}
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-crimson flex items-center justify-center font-body text-[9px] text-cream font-medium tracking-wider">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-display text-xl text-cream mb-2">{step.title}</h3>
                  <p className="font-body text-cream/40 text-[13px] leading-relaxed">{step.desc}</p>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>

        {/* CTA */}
        <AnimSection delay={200}>
          <div className="text-center mt-14 md:mt-20">
            <button
              onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-block px-10 py-4 border border-olive/30 text-olive font-body text-[11px] tracking-[0.28em] uppercase hover:bg-olive hover:text-bark hover:border-olive transition-all duration-300"
            >
              Explore the Collection
            </button>
          </div>
        </AnimSection>
      </div>
    </section>
  )
}
