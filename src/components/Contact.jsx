import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const INTERESTS = [
  { value: '',           label: "I'm interested in…" },
  { value: 'collection', label: 'A ring from the collection' },
  { value: 'custom',     label: 'A custom ring from my silver' },
  { value: 'gift',       label: 'A gift for someone special' },
  { value: 'sizing',     label: 'Help with sizing / questions' },
  { value: 'wholesale',  label: 'Wholesale / Retail partnership' },
  { value: 'other',      label: 'Something else' },
]

function AnimSection({ children, className = '', delay = 0, variant = '' }) {
  const ref = useScrollAnimation()
  return (
    <div ref={ref} className={`animate-on-scroll ${variant} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

function InfoItem({ icon, label, value, href }) {
  const content = (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-full border border-cream/10 flex items-center justify-center flex-shrink-0 mt-0.5">
        <svg className="w-4 h-4 text-olive" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {icon}
        </svg>
      </div>
      <div>
        <p className="font-body text-[10px] tracking-[0.35em] uppercase text-cream/35 mb-1">{label}</p>
        <p className="font-body text-cream/75 text-[14px] leading-snug">{value}</p>
      </div>
    </div>
  )

  if (href) {
    return <a href={href} className="block hover:opacity-80 transition-opacity">{content}</a>
  }
  return <div>{content}</div>
}

export default function Contact() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', interest: '', size: '', message: ''
  })
  const [sending,  setSending]  = useState(false)
  const [sent,     setSent]     = useState(false)
  const [error,    setError]    = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.firstName || !form.email || !form.message) {
      setError('Please fill in your name, email, and message.')
      return
    }
    setSending(true)
    await new Promise((r) => setTimeout(r, 900))
    setSending(false)
    setSent(true)
    setTimeout(() => setSent(false), 5000)
    setForm({ firstName: '', lastName: '', email: '', interest: '', size: '', message: '' })
  }

  const inputClass =
    'w-full bg-transparent border-b border-cream/15 py-3 font-body text-[14px] text-cream placeholder:text-cream/30 focus:outline-none focus:border-olive/60 transition-colors duration-200'
  const labelClass = 'block font-body text-[10px] tracking-[0.3em] uppercase text-cream/40 mb-2'

  return (
    <section
      id="contact"
      className="py-24 md:py-36 bg-bark text-cream overflow-hidden"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section header */}
        <div className="text-center mb-14 md:mb-18">
          <AnimSection>
            <span className="font-body text-[10px] tracking-[0.42em] uppercase text-olive/60">
              Contact
            </span>
          </AnimSection>
          <AnimSection delay={100}>
            <h2
              id="contact-heading"
              className="font-display text-4xl md:text-5xl lg:text-6xl text-cream mt-4 leading-[1.1]"
            >
              Let&apos;s Make<br /><em className="text-olive">Something Beautiful</em>
            </h2>
          </AnimSection>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* ── Left: Info ── */}
          <AnimSection variant="fade-left" delay={100}>
            <div className="space-y-8">
              <p className="font-body text-cream/50 text-[14px] leading-relaxed max-w-sm">
                Whether you&apos;re interested in a ring from the collection, want to commission
                a custom piece from your own silver, or simply have a question — we&apos;d
                love to hear from you.
              </p>

              <div className="space-y-6">
                <InfoItem
                  icon={<><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></>}
                  label="Location"
                  value={"Chattanooga, TN\nBy appointment · Local pickup available"}
                />
                <InfoItem
                  icon={<path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>}
                  label="Email"
                  value="hello@silverstarrings.com"
                  href="mailto:hello@silverstarrings.com"
                />
                <InfoItem
                  icon={<><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></>}
                  label="Instagram"
                  value="@silverstarrings"
                  href="https://instagram.com/silverstarrings"
                />
              </div>

              <div className="pt-6 border-t border-cream/8">
                <p className="font-body text-[10px] tracking-[0.3em] uppercase text-cream/30 mb-3">
                  Response Time
                </p>
                <p className="font-body text-cream/50 text-[13px] leading-relaxed">
                  We typically respond within 1–2 business days.
                  Custom commissions may take 3–6 weeks depending on complexity.
                </p>
              </div>
            </div>
          </AnimSection>

          {/* ── Right: Form ── */}
          <AnimSection variant="fade-right" delay={200}>
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                <svg className="w-12 h-12 text-olive mb-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <h3 className="font-display text-2xl text-cream mb-2">Message Sent!</h3>
                <p className="font-body text-cream/50 text-[14px]">
                  Thank you — we&apos;ll be in touch within 1–2 business days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                {/* Name row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className={labelClass}>First Name *</label>
                    <input
                      id="firstName" name="firstName" type="text"
                      value={form.firstName} onChange={handleChange}
                      placeholder="Stella" autoComplete="given-name"
                      className={inputClass} required
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className={labelClass}>Last Name</label>
                    <input
                      id="lastName" name="lastName" type="text"
                      value={form.lastName} onChange={handleChange}
                      placeholder="Wright" autoComplete="family-name"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className={labelClass}>Email *</label>
                  <input
                    id="email" name="email" type="email"
                    value={form.email} onChange={handleChange}
                    placeholder="you@example.com" autoComplete="email"
                    className={inputClass} required
                  />
                </div>

                {/* Interest */}
                <div>
                  <label htmlFor="interest" className={labelClass}>I&apos;m Interested In</label>
                  <select
                    id="interest" name="interest"
                    value={form.interest} onChange={handleChange}
                    className={`${inputClass} cursor-pointer bg-bark`}
                  >
                    {INTERESTS.map(({ value, label }) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>

                {/* Ring size */}
                <div>
                  <label htmlFor="size" className={labelClass}>Ring Size (if known)</label>
                  <input
                    id="size" name="size" type="text"
                    value={form.size} onChange={handleChange}
                    placeholder="e.g. 7 · Don't know? Ask us!"
                    className={inputClass}
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className={labelClass}>Message *</label>
                  <textarea
                    id="message" name="message"
                    value={form.message} onChange={handleChange}
                    placeholder="Tell us about your project, questions, or the story behind your spoon…"
                    rows={4}
                    className={`${inputClass} resize-none`}
                    required
                  />
                </div>

                {error && (
                  <p className="font-body text-[12px] text-crimson-light" role="alert">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-4 bg-olive text-bark font-body text-[11px] tracking-[0.3em] uppercase transition-all duration-300 hover:bg-olive-light hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98]"
                >
                  {sending ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </AnimSection>
        </div>
      </div>
    </section>
  )
}
