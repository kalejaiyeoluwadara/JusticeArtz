import type { Film } from '../data/films'

export type FrameFinish = 'ebony' | 'oak' | 'gesso'

/** Rotates frame mouldings so a wall of pieces doesn't look uniform. */
export const finishFor = (i: number): FrameFinish => (['ebony', 'oak', 'gesso'] as const)[i % 3]

/** Path to a processed artwork image in /public/art. */
export const artSrc = (image: string, size: 800 | 1600 = 1600) => `/art/${image}${size === 800 ? '-800' : ''}.webp`

export const isPlayable = (f: Film) => Boolean(f.youtubeId || f.src)
