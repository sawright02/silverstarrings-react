import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const NAV_LINKS = [
  { label: 'Our Story',   href: '#story'        },
  { label: 'The Process', href: '#process'      },
  { label: 'Collection',  href: '#collection'   },
  { label: 'Testimonials',href: '#testimonials' },
  { label: 'Contact',     href: '#contact'      },
]

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/silverstarrings',
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </>
    ),
  },
  {
    name: 'Pinterest',
    href: 'https://pinterest.com/silverstarrings',
    icon: (
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.03-2.83.19-.77 1.28-5.43 1.28-5.43s-.33-.65-.33-1.62c0-1.52.88-2.66 1.97-2.66.93 0 1.38.7 1.38 1.54 0 .94-.6 2.35-.91 3.65-.26 1.09.54 1.97 1.61 1.97 1.93 0 3.23-2.47 3.23-5.39 0-2.22-1.49-3.89-4.21-3.89-3.09 0-5.02 2.31-5.02 4.9 0 .89.26 1.52.67 2.01.18.22.21.3.14.55-.05.18-.16.61-.2.78-.07.26-.27.35-.5.25-1.39-.57-2.04-2.1-2.04-3.82 0-2.84 2.4-6.27 7.18-6.27 3.84 0 6.37 2.78 6.37 5.77 0 3.96-2.19 6.91-5.41 6.91-1.08 0-2.1-.58-2.45-1.24l-.68 2.63c-.25.95-.91 2.13-1.36 2.85.97.3 2 .46 3.07.46 5.52 0 10-4.48 10-10S17.52 2 12 2z"/>
    ),
  },
  {
    name: 'Email',
    href: 'mailto:hello@silverstarrings.com',
    icon: (
      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
    ),
  },
]

function AnimSection({ children, className = '', delay = 0 }) {
  const ref = useScrollAnimation()
  return (
    <div ref={ref} className={`animate-on-scroll ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

function scrollTo(href) {
  const id = href.replace('#', '')
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  const [email,      setEmail]      = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleNewsletter = (e) => {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 4000)
  }

  return (
    <footer id="footer" className="bg-cream border-t border-bark/8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Main footer grid */}
        <div className="py-16 md:py-20 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">

          {/* Brand column */}
          <AnimSection className="space-y-5">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Silver Star Rings — back to top"
              className="inline-block hover:opacity-80 transition-opacity"
            >
              <img src="/logo.png" alt="Silver Star Rings" width={90} height={90} />
            </button>
            <p className="font-body text-bark/50 text-[13px] leading-relaxed max-w-xs">
              Handcrafted sterling silver rings, each one shaped from a vintage
              spoon with a century of stories inside it.
            </p>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map(({ name, href, icon }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="w-9 h-9 border border-bark/15 rounded-full flex items-center justify-center text-bark/45 hover:text-olive hover:border-olive transition-all duration-200"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {icon}
                  </svg>
                </a>
              ))}
            </div>
          </AnimSection>

          {/* Nav links column */}
          <AnimSection delay={100} className="space-y-4">
            <h3 className="font-body text-[10px] tracking-[0.38em] uppercase text-bark/35">
              Explore
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {NAV_LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <button
                      onClick={() => scrollTo(href)}
                      className="font-body text-[13px] text-bark/55 hover:text-olive transition-colors duration-200 text-left"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </AnimSection>

          {/* Newsletter column */}
          <AnimSection delay={200} className="space-y-4">
            <h3 className="font-body text-[10px] tracking-[0.38em] uppercase text-bark/35">
              Stay in Touch
            </h3>
            <p className="font-body text-bark/50 text-[13px] leading-relaxed">
              New rings, studio updates, and the occasional spoon find — straight to your inbox.
            </p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 min-w-0 bg-transparent border-b border-bark/20 py-2.5 font-body text-[13px] text-bark placeholder:text-bark/30 focus:outline-none focus:border-olive/60 transition-colors"
                aria-label="Email address for newsletter"
              />
              <button
                type="submit"
                className={`px-5 py-2.5 font-body text-[10px] tracking-[0.25em] uppercase transition-all duration-300 flex-shrink-0 ${
                  subscribed
                    ? 'bg-olive text-bark'
                    : 'bg-bark text-cream hover:bg-bark/80'
                }`}
              >
                {subscribed ? '✓ Joined' : 'Join'}
              </button>
            </form>
            <p className="font-body text-[11px] text-bark/30">
              Chattanooga, TN · Made with care
            </p>
          </AnimSection>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-bark/8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-[11px] text-bark/30">
            © {new Date().getFullYear()} Silver Star Rings · All rights reserved
          </p>
          <p className="font-body text-[11px] text-bark/25 italic">
            Handcrafted with love in Chattanooga, TN
          </p>
        </div>
      </div>
    </footer>
  )
}
