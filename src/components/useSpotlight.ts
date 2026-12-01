import { useEffect, useRef } from 'react'

/** Moves a gallery-style spotlight (CSS vars --spot-x / --spot-y) toward the pointer. */
export function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--spot-x', `${((e.clientX - r.left) / r.width) * 100}%`)
        el.style.setProperty('--spot-y', `${((e.clientY - r.top) / r.height) * 100}%`)
      })
    }
    el.addEventListener('pointermove', onMove)
    return () => {
      el.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return ref
}
