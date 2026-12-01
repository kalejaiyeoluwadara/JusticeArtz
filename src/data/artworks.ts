// Artwork catalogue.
//
// Images live in /public/art as `<image>.webp` (1600px) and `<image>-800.webp`.
// They are produced from the phone photos in /assets/originals by
// `python3 -I scripts/process-art.py` (straighten, crop, even out lighting, tone).
// `ratio` is width / height of the processed image (printed by the script).
//
// Titles are working titles; size and year are optional and shown when known.
// Without an `image`, a generated pencil-sketch placeholder (<Sketch />) is used.

export type ArtCategory = 'Portraits' | 'Children' | 'Family' | 'In progress'
export type SketchVariant = 'profile' | 'portrait' | 'hands' | 'vessels' | 'eye' | 'figure'

export interface Artwork {
  id: string
  title: string
  category: ArtCategory
  medium: string
  size?: string
  year?: number
  image?: string
  ratio?: number
  sketch?: SketchVariant
  orientation: 'portrait' | 'landscape' | 'square'
  note?: string
}

export const artCategories: ArtCategory[] = ['Portraits', 'Children', 'Family', 'In progress']

const CG = 'Charcoal & graphite on paper'

const piece = (id: string, title: string, category: ArtCategory, ratio: number, extra: Partial<Artwork> = {}): Artwork => ({
  id,
  title,
  category,
  medium: CG,
  image: id,
  ratio,
  orientation: ratio > 1.05 ? 'landscape' : ratio < 0.95 ? 'portrait' : 'square',
  ...extra,
})

export const artworks: Artwork[] = [
  piece('pizzle', 'Pizzle', 'Portraits', 0.842),
  piece('the-graduate', 'The Graduate', 'Portraits', 0.791),
  piece('afro-puff', 'Afro Puff', 'Children', 0.784),
  piece('the-family', 'The Family', 'Family', 1.103),
  piece('mama', 'Mama', 'Portraits', 0.904),
  piece('little-one', 'Little One', 'Children', 0.776),
  piece('grace', 'Grace', 'Portraits', 0.834),
  piece('braids', 'Braids', 'Portraits', 0.714),
  piece('joy', 'Joy', 'Children', 0.593),
  piece('the-guitarist', 'The Guitarist', 'Portraits', 0.794),
  piece('golden-hour', 'Golden Hour', 'Portraits', 0.738, { medium: 'Charcoal on toned paper' }),
  piece('smile', 'Smile', 'Portraits', 0.801),
  piece('gele', 'Gele', 'In progress', 0.894, { note: 'Work in progress: the face is finished, the clothing is still being drawn.' }),
  piece('study-in-progress', 'Study in Progress', 'In progress', 0.726, { note: 'Work in progress, photographed mid-session.' }),
]

export const artById = (id: string) => artworks.find((a) => a.id === id)

/** Photo of Tosin at work, used on the About page. */
export const processPhoto = { image: 'process', ratio: 0.654, alt: 'Tosin drawing a portrait with a mechanical pencil' }
