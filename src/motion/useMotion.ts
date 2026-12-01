import { useEffect } from 'react'

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Site-wide motion engine. One instance runs in the layout and picks up new
 * elements as routes, filters and modals mount (via a MutationObserver):
 *
 * - `.reveal`  fades up once when it enters the viewport. Elements that enter in
 *   the same frame are staggered automatically, in reading order.
 * - `.stagger` reveals its direct children in sequence once the group enters.
 * - `.tile` gets --mx/--my pointer coordinates for its hover spotlight.
 */
export function useMotion() {
  useEffect(() => {
    const reduce = prefersReducedMotion()
    const seen = new WeakSet<Element>()

    const reveal = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => {
            const ra = a.getBoundingClientRect()
            const rb = b.getBoundingClientRect()
            return ra.top - rb.top || ra.left - rb.left
          })
          .forEach((el, i) => {
            el.style.setProperty('--d', `${i * 90}ms`)
            el.classList.add('is-in')
            reveal.unobserve(el)
          })
      },
      { rootMargin: '0px 0px -8% 0px' },
    )

    const scan = () => {
      document.querySelectorAll<HTMLElement>('.reveal:not(.is-in), .stagger:not(.is-in)').forEach((el) => {
        if (seen.has(el)) return
        seen.add(el)
        if (el.classList.contains('stagger')) {
          Array.from(el.children).forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(i)))
        }
        if (reduce) el.classList.add('is-in')
        else reveal.observe(el)
      })
    }

    let queued = 0
    const queueScan = () => {
      if (!queued) queued = requestAnimationFrame(() => ((queued = 0), scan()))
    }
    const mo = new MutationObserver(queueScan)
    mo.observe(document.body, { childList: true, subtree: true })
    scan()

    const onPointer = (e: PointerEvent) => {
      const tile = (e.target as Element | null)?.closest?.<HTMLElement>('.tile')
      if (!tile) return
      const r = tile.getBoundingClientRect()
      tile.style.setProperty('--mx', `${e.clientX - r.left}px`)
      tile.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (hover && !reduce) document.addEventListener('pointermove', onPointer, { passive: true })

    return () => {
      document.removeEventListener('pointermove', onPointer)
      cancelAnimationFrame(queued)
      mo.disconnect()
      reveal.disconnect()
    }
  }, [])
}
