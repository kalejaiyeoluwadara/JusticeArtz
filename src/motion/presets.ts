import type { Transition } from 'motion/react'

/** Shared springs so every layout move on the site feels like the same physical system. */
export const layoutSpring: Transition = { type: 'spring', bounce: 0.14, duration: 0.65 }

/** Grid item that fades/scales in (staggered by index), out, and glides when the grid re-flows. */
export const gridItem = (i: number) => ({
  layout: true,
  initial: { opacity: 0, scale: 0.94, y: 24 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.94, transition: { duration: 0.2 } },
  transition: { ...layoutSpring, delay: Math.min(i, 8) * 0.05, layout: layoutSpring },
})
