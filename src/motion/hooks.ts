import type { RefObject } from 'react'
import { useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'

/** Softens raw scroll progress so scroll-linked motion glides instead of stepping with the wheel. */
export const useSmooth = (v: MotionValue<number>) => useSpring(v, { stiffness: 220, damping: 40, mass: 0.4 })

/**
 * Hero exit: as the hero scrolls away, the copy lifts and fades while the
 * artwork drifts up and grows slightly, like Apple product-page heroes.
 */
export function useHeroScroll(target: RefObject<HTMLElement | null>) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target, offset: ['start start', 'end start'] })
  const p = useSmooth(scrollYProgress)
  const copy = {
    opacity: useTransform(p, [0, 0.45], [1, 0]),
    y: useTransform(p, [0, 0.45], [0, -60]),
    scale: useTransform(p, [0, 0.45], [1, 0.96]),
  }
  const stage = {
    y: useTransform(p, [0, 1], [0, -80]),
    scale: useTransform(p, [0, 1], [1, 1.1]),
  }
  return reduce ? { copy: {}, stage: {} } : { copy, stage }
}
