import type { Film } from '../data/films'

export type FrameFinish = 'ebony' | 'oak' | 'gesso'

/** Rotates frame mouldings so a wall of pieces doesn't look uniform. */
export const finishFor = (i: number): FrameFinish => (['ebony', 'oak', 'gesso'] as const)[i % 3]

export const isPlayable = (f: Film) => Boolean(f.youtubeId || f.src)
