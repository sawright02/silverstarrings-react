import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'Our Story',  href: '#story'        },
  { label: 'The Process', href: '#process'      },
  { label: 'Collection', href: '#collection'   },
  { label: 'Reviews',    href: '#testimonials' },
]

function scrollTo(href) {
  const id = href.replace('#', '')
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navigation() {
  const [scrolled,    setScrolled]    = useState(false)
  const [menuOpen,    setMenuOpen]    = useState(false)
  const [activeLink,  setActiveLink]  = useState('')

  /* ── Scroll detection ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── Active section detection ── */
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.replace('#', ''))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  /* ── Close menu on outside click ── */
  useEffect(() => {
    if (!menuOpen) return
    const close = (e) => {
      if (!e.target.closest('#mobile-menu') && !e.target.closest('#hamburger')) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [menuOpen])

  const handleLink = (href) => {
    scrollTo(href)
    setMenuOpen(false)
  }

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/96 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex-shrink-0 focus-visible:ring-olive"
          aria-label="Silver Star Rings — back to top"
        >
          <img src="/logo.png" alt="Silver Star Rings" width={80} height={80} className="transition-opacity duration-300 hover:opacity-80" />
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map(({ label, href }) => (
            <button
              key={href}
              onClick={() => handleLink(href)}
              className={`font-body text-[11px] tracking-[0.28em] uppercase transition-colors duration-200 ${
                activeLink === href
                  ? 'text-olive'
                  : scrolled
                  ? 'text-bark hover:text-olive'
                  : 'text-bark/70 hover:text-bark'
              }`}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => handleLink('#contact')}
            className="ml-2 px-6 py-2.5 bg-crimson text-cream font-body text-[11px] tracking-[0.28em] uppercase transition-all duration-300 hover:bg-crimson-light hover:shadow-md active:scale-95"
          >
            Get in Touch
          </button>
        </nav>

        {/* Hamburger */}
        <button
          id="hamburger"
          onClick={() => setMenuOpen((o) => !o)}
          className="md:hidden flex flex-col gap-[5px] p-2 -mr-2"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-6 h-[1.5px] bg-bark transition-all duration-300 origin-center ${
              menuOpen ? 'rotate-45 translate-y-[6.5px]' : ''
            }`}
          />
          <span
            className={`block w-6 h-[1.5px] bg-bark transition-all duration-300 ${
              menuOpen ? 'opacity-0 scale-x-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-[1.5px] bg-bark transition-all duration-300 origin-center ${
              menuOpen ? '-rotate-45 -translate-y-[6.5px]' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav
          className="bg-cream/98 backdrop-blur-md border-t border-bark/8 px-5 pt-4 pb-6 flex flex-col gap-1"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map(({ label, href }) => (
            <button
              key={href}
              onClick={() => handleLink(href)}
              className="text-left py-3 font-body text-[11px] tracking-[0.28em] uppercase text-bark hover:text-olive border-b border-bark/6 last:border-0 transition-colors"
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => handleLink('#contact')}
            className="mt-3 py-3 bg-crimson text-cream font-body text-[11px] tracking-[0.28em] uppercase text-center"
          >
            Get in Touch
          </button>
        </nav>
      </div>
    </header>
  )
}
