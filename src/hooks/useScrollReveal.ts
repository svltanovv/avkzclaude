import { useEffect } from 'react'

/**
 * Elements with data-reveal get the class "is-in" while they are on screen,
 * so CSS can make them "come toward the viewer" every time the page scrolls to them.
 * New elements (tab switches, language change) are picked up automatically.
 */
export function useScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('is-in', e.isIntersecting)),
      { threshold: 0.22, rootMargin: '0px 0px -6% 0px' },
    )
    const seen = new WeakSet<Element>()
    const scan = () =>
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        if (seen.has(el)) return
        seen.add(el)
        io.observe(el)
      })
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}
