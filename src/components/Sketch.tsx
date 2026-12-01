import { useId } from 'react'
import type { SketchVariant } from '../data/artworks'

/**
 * Generated graphite-style line drawings used as placeholders until real
 * artwork scans are added. `draw` animates the strokes as if being sketched.
 */

interface Props {
  variant: SketchVariant
  draw?: boolean
  title?: string
}

const boxes: Record<SketchVariant, [number, number]> = {
  profile: [300, 400],
  portrait: [300, 400],
  figure: [300, 400],
  hands: [400, 300],
  eye: [400, 300],
  vessels: [300, 300],
}

export function Sketch({ variant, draw = false, title }: Props) {
  const uid = useId().replace(/:/g, '')
  const [w, h] = boxes[variant]
  const hatch = `h-${uid}`
  const hatchDense = `hd-${uid}`
  const wobble = `w-${uid}`
  const grain = `g-${uid}`

  return (
    <svg
      className={`sketch${draw ? ' sketch--draw' : ''}`}
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={title ? `${title} (placeholder sketch)` : 'Placeholder sketch'}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id={hatch} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="var(--graphite-ink)" strokeWidth="0.9" opacity="0.55" />
        </pattern>
        <pattern id={hatchDense} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-52)">
          <line x1="0" y1="0" x2="0" y2="4" stroke="var(--graphite-ink)" strokeWidth="0.8" opacity="0.6" />
        </pattern>
        <filter id={wobble}>
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="3" />
        </filter>
        <filter id={grain} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.09 0" />
        </filter>
      </defs>

      <rect width={w} height={h} fill="var(--paper)" />
      <g filter={`url(#${wobble})`} fill="none" stroke="var(--graphite-ink)" strokeLinecap="round" strokeLinejoin="round">
        {renderVariant(variant, `url(#${hatch})`, `url(#${hatchDense})`)}
      </g>
      <rect width={w} height={h} filter={`url(#${grain})`} />
    </svg>
  )
}

function renderVariant(v: SketchVariant, hatch: string, dense: string) {
  switch (v) {
    case 'profile':
      return (
        <>
          <path d="M214 64 C252 92 262 150 238 192 C224 216 206 226 204 258 L204 330 L232 400" fill={hatch} stroke="none" />
          <path className="ln" pathLength={1} strokeWidth="2.2" d="M214 64 C172 32 112 42 102 96 C98 112 99 122 93 134 L79 160 C76 167 81 170 89 171 L93 173 C91 181 96 185 93 191 C91 197 97 199 95 205 C94 215 101 224 120 224 C132 224 138 232 138 252 L138 330 L96 400" />
          <path className="ln" pathLength={1} strokeWidth="1.8" d="M214 64 C252 92 262 150 238 192 C224 216 206 226 204 258 L204 330 L232 400" />
          <path className="ln" pathLength={1} strokeWidth="1.2" d="M116 128 C122 124 130 124 136 128 M118 132 C124 135 130 134 134 131" />
          <path className="ln" pathLength={1} strokeWidth="1.4" d="M180 120 C192 130 194 150 182 160 C176 165 172 158 176 150" />
          <path d="M140 230 C150 250 170 262 200 262 L204 300 L140 300 Z" fill={dense} stroke="none" opacity="0.7" />
        </>
      )
    case 'portrait':
      return (
        <>
          <ellipse cx="150" cy="168" rx="72" ry="96" fill={hatch} stroke="none" opacity="0.35" />
          <path className="ln" pathLength={1} strokeWidth="2.2" d="M80 150 C78 82 118 62 150 62 C186 62 224 84 220 152 C218 200 196 252 150 262 C108 252 82 204 80 150 Z" />
          <path className="ln" pathLength={1} strokeWidth="1.5" d="M104 150 C114 142 128 142 136 150 M164 150 C172 142 188 142 196 150" />
          <circle cx="120" cy="152" r="5" fill="var(--graphite-ink)" stroke="none" />
          <circle cx="180" cy="152" r="5" fill="var(--graphite-ink)" stroke="none" />
          <path className="ln" pathLength={1} strokeWidth="1.4" d="M150 160 L144 196 C146 202 156 202 160 198" />
          <path className="ln" pathLength={1} strokeWidth="1.6" d="M128 222 C140 216 160 216 172 222 C160 230 140 230 128 222 Z" />
          <path className="ln" pathLength={1} strokeWidth="2" d="M124 250 L120 300 C80 310 46 336 30 400 M176 250 L180 300 C220 310 254 336 270 400" />
          <path d="M80 140 C84 90 110 70 150 66 C120 80 100 110 98 160 Z" fill={dense} stroke="none" opacity="0.8" />
        </>
      )
    case 'figure':
      return (
        <>
          <circle className="ln" pathLength={1} cx="160" cy="70" r="26" strokeWidth="2" />
          <path className="ln" pathLength={1} strokeWidth="2.2" d="M156 96 C150 150 146 190 150 230 M150 230 C140 290 118 330 100 390 M150 230 C170 290 186 330 210 390" />
          <path className="ln" pathLength={1} strokeWidth="1.8" d="M156 118 C130 140 110 170 96 200 M156 118 C186 132 210 150 226 128" />
          <path className="ln" pathLength={1} strokeWidth="1" opacity="0.6" d="M120 110 C140 104 180 104 196 112 M132 236 C146 228 160 228 172 236" />
          <path d="M150 230 C166 290 180 330 206 390 L222 390 C198 320 180 270 170 230 Z" fill={hatch} stroke="none" />
        </>
      )
    case 'hands':
      return (
        <>
          <path d="M60 220 C120 190 180 180 240 200 C200 230 140 250 60 250 Z" fill={hatch} stroke="none" />
          <path className="ln" pathLength={1} strokeWidth="2.2" d="M40 230 C90 200 140 170 190 150 C210 142 232 150 226 166 C220 180 196 186 176 194" />
          <path className="ln" pathLength={1} strokeWidth="1.8" d="M150 166 C170 120 196 98 214 104 C228 110 220 128 206 146 M180 154 C210 116 238 104 252 114 C262 124 248 142 226 166 M226 166 C256 140 280 134 290 146 C298 158 280 176 252 196" />
          <path className="ln" pathLength={1} strokeWidth="2.2" d="M360 90 C320 120 290 150 266 190 C252 214 236 236 220 250 C200 266 170 270 150 262" />
          <path className="ln" pathLength={1} strokeWidth="1.4" d="M196 220 C210 214 226 214 236 222 M206 236 C220 230 232 232 240 240" />
          <path d="M300 120 C290 150 276 176 262 196 L290 200 C306 170 320 140 330 112 Z" fill={dense} stroke="none" opacity="0.7" />
        </>
      )
    case 'eye':
      return (
        <>
          <path d="M60 150 C120 70 280 70 340 150 C280 120 120 120 60 150 Z" fill={hatch} stroke="none" opacity="0.8" />
          <path className="ln" pathLength={1} strokeWidth="2.4" d="M50 152 C120 70 280 70 350 152 C280 226 120 226 50 152 Z" />
          <circle cx="200" cy="150" r="52" fill={hatch} stroke="none" />
          <circle className="ln" pathLength={1} cx="200" cy="150" r="52" strokeWidth="2" />
          <circle cx="200" cy="150" r="22" fill="var(--graphite-ink)" stroke="none" />
          <circle cx="214" cy="136" r="8" fill="var(--paper)" stroke="none" />
          <path className="ln" pathLength={1} strokeWidth="1.4" d="M80 120 L68 100 M110 100 L102 78 M150 88 L146 64 M200 84 L200 60 M250 88 L256 64 M290 100 L300 80 M320 120 L334 104" />
          <path className="ln" pathLength={1} strokeWidth="1.6" d="M40 70 C120 20 280 20 360 70" />
        </>
      )
    case 'vessels':
      return (
        <>
          <path d="M60 140 C40 190 60 250 110 256 C160 250 176 190 156 140 Z" fill={hatch} stroke="none" />
          <path className="ln" pathLength={1} strokeWidth="2.2" d="M76 110 C80 128 64 132 58 150 C40 200 60 252 108 258 C158 252 178 200 160 150 C152 132 138 128 140 110" />
          <ellipse className="ln" pathLength={1} cx="108" cy="110" rx="34" ry="8" strokeWidth="1.8" />
          <path className="ln" pathLength={1} strokeWidth="2.2" d="M186 170 C176 196 184 252 214 258 C248 252 256 196 244 170" />
          <ellipse className="ln" pathLength={1} cx="215" cy="170" rx="30" ry="8" strokeWidth="1.8" />
          <path d="M230 176 C250 200 248 250 216 256 C240 236 240 200 230 176 Z" fill={dense} stroke="none" />
          <path className="ln" pathLength={1} strokeWidth="1.2" opacity="0.6" d="M20 262 L280 262" />
        </>
      )
  }
}
