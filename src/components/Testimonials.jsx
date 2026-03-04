import { useScrollAnimation } from '../hooks/useScrollAnimation'

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah M.',
    location: 'Nashville, TN',
    ring: 'Custom Heirloom Ring',
    text: "I brought in my great-grandmother's silver spoon and the ring I received is beyond anything I could have imagined. I wear it every single day without fail.",
    rating: 5,
  },
  {
    id: 2,
    name: 'James L.',
    location: 'Atlanta, GA',
    ring: 'Moonrise Band',
    text: "Bought the Moonrise Band for my wife's birthday. The craftsmanship is extraordinary — it looks like fine jewelry but carries so much more meaning and soul.",
    rating: 5,
  },
  {
    id: 3,
    name: 'Claire B.',
    location: 'Chattanooga, TN',
    ring: 'Heritage Scroll',
    text: "As a local, I'm so proud to support this business. My Heritage Scroll ring is absolutely gorgeous and stops conversations wherever I go.",
    rating: 5,
  },
  {
    id: 4,
    name: 'Margot T.',
    location: 'Knoxville, TN',
    ring: 'Constellation Ring',
    text: "The packaging alone made me tear up. The ring inside was even more beautiful. Worth every penny and then some — truly a piece of art.",
    rating: 5,
  },
]

const PRESS = ['Chattanooga Times', 'Southern Living', 'Handmade Business', 'Craft Report']

function StarRating({ count = 5 }) {
  return (
    <div className="flex gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-olive" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  )
}

function TestimonialCard({ t, delay = 0 }) {
  const ref = useScrollAnimation()
  return (
    <blockquote
      ref={ref}
      className="animate-on-scroll relative p-8 md:p-10 bg-warm-white border border-bark/6 overflow-hidden"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Decorative quote mark */}
      <span
        className="absolute top-4 right-7 font-display text-[7rem] leading-none text-olive/8 select-none pointer-events-none"
        aria-hidden="true"
      >
        &ldquo;
      </span>

      <StarRating count={t.rating} />

      <p className="font-display text-[1.12rem] md:text-[1.2rem] text-bark italic leading-relaxed mt-5 mb-7 relative z-10">
        &ldquo;{t.text}&rdquo;
      </p>

      <footer className="flex items-end justify-between">
        <div>
          <cite className="font-body text-sm font-medium text-bark not-italic">{t.name}</cite>
          <p className="font-body text-[11px] text-bark/45 mt-0.5">{t.location}</p>
        </div>
        <span className="font-body text-[10px] tracking-[0.22em] uppercase text-olive/70 text-right max-w-[140px] leading-snug">
          {t.ring}
        </span>
      </footer>

      {/* Accent bar */}
      <div className="absolute bottom-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-olive/20 to-transparent" aria-hidden="true" />
    </blockquote>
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

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 md:py-36 bg-cream overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section header */}
        <div className="text-center mb-14 md:mb-18">
          <AnimSection>
            <span className="font-body text-[10px] tracking-[0.42em] uppercase text-olive">
              Testimonials
            </span>
          </AnimSection>
          <AnimSection delay={100}>
            <h2
              id="testimonials-heading"
              className="font-display text-4xl md:text-5xl lg:text-6xl text-bark mt-4 leading-[1.1]"
            >
              Stories from<br /><em>Our Customers</em>
            </h2>
          </AnimSection>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.id} t={t} delay={i * 110 + 100} />
          ))}
        </div>

        {/* Rating summary */}
        <AnimSection delay={200}>
          <div className="mt-12 flex flex-col items-center gap-3">
            <div className="flex gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} className="w-5 h-5 text-olive" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
            </div>
            <p className="font-body text-[12px] text-bark/40 tracking-wide" aria-label="5.0 average rating from over 100 customers">
              5.0 average · 100+ happy customers
            </p>
          </div>
        </AnimSection>

        {/* Press */}
        <AnimSection>
          <div className="mt-16 md:mt-20 pt-12 border-t border-bark/8">
            <p className="text-center font-body text-[10px] tracking-[0.42em] uppercase text-bark/25 mb-8">
              As Seen In
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-14">
              {PRESS.map((pub) => (
                <span
                  key={pub}
                  className="font-display text-lg text-bark/18 hover:text-bark/40 transition-colors duration-300 italic cursor-default"
                >
                  {pub}
                </span>
              ))}
            </div>
          </div>
        </AnimSection>
      </div>
    </section>
  )
}
