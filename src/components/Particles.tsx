import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../motion/useMotion'

type Mote = {
  x: number
  y: number
  r: number
  z: number // depth 0 (far) → 1 (near)
  vx: number
  vy: number
  phase: number
  speed: number
  fleck: boolean // a short graphite-like stroke instead of a dot
  angle: number
}

/**
 * Floating dust motes, like graphite dust caught in a studio light.
 * Far motes are small, dim and slow; near ones are larger, softer and drift
 * with the cursor. Pauses offscreen; renders a still frame for reduced motion.
 */
export function Particles({ density = 0.00011 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduce = prefersReducedMotion()
    let w = 0
    let h = 0
    let dpr = 1
    let motes: Mote[] = []
    let raf = 0
    let visible = true
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

    const spawn = (anywhere: boolean): Mote => {
      const z = Math.random() ** 1.6
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : h + 10,
        r: 0.4 + z * 2.2,
        z,
        vx: (Math.random() - 0.5) * 0.08,
        vy: -(0.05 + z * 0.25 + Math.random() * 0.08),
        phase: Math.random() * Math.PI * 2,
        speed: 0.004 + Math.random() * 0.01,
        fleck: Math.random() < 0.14,
        angle: Math.random() * Math.PI,
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(220, w * h * density))
      motes = Array.from({ length: count }, () => spawn(true))
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      pointer.x += (pointer.tx - pointer.x) * 0.04
      pointer.y += (pointer.ty - pointer.y) * 0.04

      for (const m of motes) {
        if (!reduce) {
          m.x += m.vx + Math.sin(t * 0.0003 + m.phase) * 0.12 * (0.3 + m.z)
          m.y += m.vy
          m.angle += 0.002
          if (m.y < -10) Object.assign(m, spawn(false))
          if (m.x < -10) m.x = w + 10
          if (m.x > w + 10) m.x = -10
        }

        const twinkle = 0.55 + 0.45 * Math.sin(t * m.speed * 0.2 + m.phase)
        const alpha = (0.12 + m.z * 0.6) * twinkle
        const px = m.x + pointer.x * m.z * 18
        const py = m.y + pointer.y * m.z * 12

        if (m.fleck) {
          const len = 2 + m.z * 5
          ctx.strokeStyle = `rgba(255,255,255,${alpha * 0.8})`
          ctx.lineWidth = 0.6 + m.z * 0.6
          ctx.lineCap = 'round'
          ctx.beginPath()
          ctx.moveTo(px - Math.cos(m.angle) * len, py - Math.sin(m.angle) * len)
          ctx.lineTo(px + Math.cos(m.angle) * len, py + Math.sin(m.angle) * len)
          ctx.stroke()
          continue
        }

        // Near motes get a soft halo, like out-of-focus dust in a lens.
        if (m.z > 0.6) {
          const g = ctx.createRadialGradient(px, py, 0, px, py, m.r * 4)
          g.addColorStop(0, `rgba(255,248,236,${alpha * 0.5})`)
          g.addColorStop(1, 'rgba(255,248,236,0)')
          ctx.fillStyle = g
          ctx.beginPath()
          ctx.arc(px, py, m.r * 4, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.fillStyle = `rgba(255,255,255,${alpha})`
        ctx.beginPath()
        ctx.arc(px, py, m.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = (t: number) => {
      draw(t)
      if (visible) raf = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    let io: IntersectionObserver | undefined
    if (reduce) {
      draw(0)
    } else {
      io = new IntersectionObserver(([entry]) => {
        const was = visible
        visible = entry.isIntersecting
        if (visible && !was) raf = requestAnimationFrame(loop)
      })
      io.observe(canvas)
      window.addEventListener('pointermove', onMove, { passive: true })
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io?.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [density])

  return <canvas ref={ref} className="particles" aria-hidden="true" />
}
