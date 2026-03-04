import { useEffect, useRef } from 'react'

/**
 * Returns a ref. When the element enters the viewport it gains
 * the 'is-visible' class, triggering the CSS transition.
 *
 * @param {object} options
 * @param {number}  options.threshold  - 0–1, defaults to 0.12
 * @param {string}  options.rootMargin - IntersectionObserver rootMargin
 * @param {boolean} options.once       - Only fire once (default true)
 */
export function useScrollAnimation({
  threshold  = 0.12,
  rootMargin = '0px 0px -48px 0px',
  once       = true,
} = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          if (once) observer.unobserve(el)
        } else if (!once) {
          el.classList.remove('is-visible')
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return ref
}

/**
 * Registers all [data-animate] children of the container ref,
 * staggering them by their [data-delay] attribute.
 */
export function useScrollAnimateChildren(options = {}) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const els = container.querySelectorAll('[data-animate]')
    const observers = []

    els.forEach((el) => {
      el.classList.add('animate-on-scroll')
      const delay = el.dataset.delay || '0'
      el.style.transitionDelay = `${delay}ms`

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            observer.unobserve(el)
          }
        },
        { threshold: options.threshold || 0.1, rootMargin: options.rootMargin || '0px 0px -48px 0px' }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [options.threshold, options.rootMargin])

  return containerRef
}
