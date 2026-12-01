import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useSmooth } from './hooks'

/** Media that scales up to full size as it scrolls into place. */
export function ScrollZoom({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.35'] })
  const p = useSmooth(scrollYProgress)
  const scale = useTransform(p, [0, 1], [0.84, 1])
  const opacity = useTransform(p, [0, 0.6], [0.35, 1])

  return (
    <div ref={ref} className={className}>
      <motion.div style={reduce ? undefined : { scale, opacity, transformOrigin: '50% 0%' }}>{children}</motion.div>
    </div>
  )
}

type Part = string | Unit
type Unit = { text: string; className?: string }

/**
 * Headline whose words light up one after another as it scrolls into view.
 * String parts are split into words; object parts light up as one unit
 * (so gradient text keeps one continuous gradient).
 */
export function ScrollWords({ parts, as: Tag = 'h2', className }: { parts: Part[]; as?: 'h1' | 'h2'; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'start 0.45'] })
  const p = useSmooth(scrollYProgress)

  const units = parts.flatMap((part): Unit[] =>
    typeof part === 'string' ? part.split(/\s+/).filter(Boolean).map((text) => ({ text })) : [part],
  )

  return (
    <Tag ref={ref} className={className}>
      {units.map((u, i) => (
        <Word key={i} p={p} i={i} n={units.length} reduce={!!reduce} className={u.className}>
          {u.text}
        </Word>
      ))}
    </Tag>
  )
}

function Word({ p, i, n, reduce, className, children }: { p: MotionValue<number>; i: number; n: number; reduce: boolean; className?: string; children: string }) {
  const opacity = useTransform(p, [i / n, (i + 1) / n], [0.16, 1])
  return (
    <>
      <motion.span className={className} style={reduce ? undefined : { opacity }}>
        {children}
      </motion.span>{' '}
    </>
  )
}
