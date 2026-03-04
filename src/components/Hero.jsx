import { useEffect, useRef } from 'react'

/* ── Decorative floating star ── */
function StarOrnament({ className = '', style = {} }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
    </svg>
  )
}

/* ── Spinning ring SVG ── */
function DecoRing({ size = 320, duration = '18s', reverse = false, opacity = 0.12 }) {
  return (
    <svg
      width={size} height={size}
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
      style={{
        animation: `${reverse ? 'spinReverse' : 'spin'} ${duration} linear infinite`,
        opacity,
      }}
    >
      <circle cx="160" cy="160" r="150" stroke="#8B9A2A" strokeWidth="1" strokeDasharray="4 8" />
      <circle cx="160" cy="160" r="130" stroke="#8B9A2A" strokeWidth="0.5" />
    </svg>
  )
}

export default function Hero() {
  const heroRef = useRef(null)

  /* ── Parallax on scroll ── */
  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const onScroll = () => {
      const y = window.scrollY
      el.style.setProperty('--parallax-y', `${y * 0.3}px`)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center bg-cream overflow-hidden"
      aria-label="Hero"
    >
      {/* Ambient radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 45%, rgba(139,154,42,0.08) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 20% 80%, rgba(139,28,28,0.05) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      {/* Dot-grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(circle, #2A1810 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          transform: 'translateY(var(--parallax-y, 0))',
        }}
        aria-hidden="true"
      />

      {/* Decorative spinning rings */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none" aria-hidden="true">
        <div className="absolute -translate-x-1/2 -translate-y-1/2">
          <DecoRing size={560} duration="28s" opacity={0.08} />
        </div>
        <div className="absolute -translate-x-1/2 -translate-y-1/2">
          <DecoRing size={420} duration="20s" reverse opacity={0.10} />
        </div>
        <div className="absolute -translate-x-1/2 -translate-y-1/2">
          <DecoRing size={280} duration="14s" opacity={0.12} />
        </div>
      </div>

      {/* Floating star ornaments */}
      <StarOrnament
        className="absolute text-olive animate-float"
        style={{ top: '12%', left: '8%', width: 20, opacity: 0.35, animationDelay: '0s' }}
      />
      <StarOrnament
        className="absolute text-crimson animate-float-slow"
        style={{ top: '18%', right: '10%', width: 14, opacity: 0.45, animationDelay: '1.2s' }}
      />
      <StarOrnament
        className="absolute text-olive animate-float"
        style={{ bottom: '22%', left: '12%', width: 10, opacity: 0.3, animationDelay: '0.7s' }}
      />
      <StarOrnament
        className="absolute text-bark animate-float-slow"
        style={{ bottom: '28%', right: '8%', width: 18, opacity: 0.2, animationDelay: '2s' }}
      />
      <StarOrnament
        className="absolute text-crimson animate-float"
        style={{ top: '40%', left: '4%', width: 8, opacity: 0.4, animationDelay: '1.5s' }}
      />
      <StarOrnament
        className="absolute text-olive animate-float-slow"
        style={{ top: '38%', right: '5%', width: 12, opacity: 0.35, animationDelay: '0.4s' }}
      />

      {/* ── Hero content ── */}
      <div className="relative z-10 flex flex-col items-center text-center px-5 max-w-3xl mx-auto">

        {/* Logo mark */}
        <div className="mb-8 animate-fade-in-down" style={{ animationDelay: '0.1s' }}>
          <img src="/logo.png" alt="Silver Star Rings" width={120} height={120} />
        </div>

        {/* Location badge */}
        <div
          className="mb-6 animate-fade-in-up"
          style={{ animationDelay: '0.3s', opacity: 0, animation: 'fadeInUp 0.7s 0.3s ease-out forwards' }}
        >
          <span className="inline-flex items-center gap-2 font-body text-[10px] tracking-[0.42em] uppercase text-olive/70">
            <span className="w-5 h-px bg-olive/40 inline-block" />
            Chattanooga, TN
            <span className="w-5 h-px bg-olive/40 inline-block" />
          </span>
        </div>

        {/* H1 */}
        <h1
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-bark leading-[1.05] mb-6"
          style={{ opacity: 0, animation: 'fadeInUp 0.8s 0.5s ease-out forwards' }}
        >
          Where Spoons<br />
          <em className="text-shimmer text-shimmer-animate">Become Heirlooms</em>
        </h1>

        {/* Sub-copy */}
        <p
          className="font-body text-bark/55 text-base md:text-lg leading-relaxed mb-10 max-w-md"
          style={{ opacity: 0, animation: 'fadeInUp 0.8s 0.7s ease-out forwards' }}
        >
          Each ring is hand-shaped from a vintage sterling silver spoon — a one-of-a-kind
          piece that carries a century of history on your finger.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row gap-4 items-center"
          style={{ opacity: 0, animation: 'fadeInUp 0.8s 0.9s ease-out forwards' }}
        >
          <button
            onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 bg-crimson text-cream font-body text-[11px] tracking-[0.3em] uppercase transition-all duration-300 hover:bg-crimson-light hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
          >
            Explore Collection
          </button>
          <button
            onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 border border-bark/20 text-bark font-body text-[11px] tracking-[0.3em] uppercase transition-all duration-300 hover:border-bark/50 hover:bg-bark/5 hover:-translate-y-0.5"
          >
            Our Story
          </button>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity: 0, animation: 'fadeInUp 0.8s 1.4s ease-out forwards' }}
        aria-hidden="true"
      >
        <span className="font-body text-[9px] tracking-[0.4em] uppercase text-bark/30">Scroll</span>
        <div className="relative w-px h-10 bg-bark/10 overflow-hidden">
          <div className="absolute top-0 w-full h-1/2 bg-olive/60 animate-pulse-slow" />
        </div>
      </div>
    </section>
  )
}
