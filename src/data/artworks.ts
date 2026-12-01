// Artwork catalogue. While real scans are pending, `image` is left empty and a
// generated pencil-sketch placeholder (see <Sketch />) is shown in the frame.
// To add a real piece: drop the file in /public/art and set image: '/art/file.jpg'.

export type ArtCategory = 'Portraits' | 'Commissions' | 'Studies'
export type SketchVariant = 'profile' | 'portrait' | 'hands' | 'vessels' | 'eye' | 'figure'

export interface Artwork {
  id: string
  title: string
  category: ArtCategory
  medium: string
  size: string
  year: number
  image?: string
  sketch: SketchVariant
  orientation: 'portrait' | 'landscape' | 'square'
  note?: string
}

export const artCategories: ArtCategory[] = ['Portraits', 'Commissions', 'Studies']

export const artworks: Artwork[] = [
  { id: 'quiet-strength', title: 'Quiet Strength', category: 'Portraits', medium: 'Graphite on paper', size: '42 × 59.4 cm', year: 2025, sketch: 'profile', orientation: 'portrait', note: 'Placeholder — artwork coming soon.' },
  { id: 'mother', title: 'Mother', category: 'Commissions', medium: 'Graphite & charcoal', size: '29.7 × 42 cm', year: 2025, sketch: 'portrait', orientation: 'portrait' },
  { id: 'work-hands', title: 'Working Hands', category: 'Studies', medium: 'Graphite on paper', size: '42 × 29.7 cm', year: 2024, sketch: 'hands', orientation: 'landscape' },
  { id: 'clay-pots', title: 'Clay & Light', category: 'Studies', medium: 'Pencil on toned paper', size: '30 × 30 cm', year: 2024, sketch: 'vessels', orientation: 'square' },
  { id: 'witness', title: 'Witness', category: 'Portraits', medium: 'Graphite on paper', size: '21 × 29.7 cm', year: 2024, sketch: 'eye', orientation: 'landscape' },
  { id: 'the-groom', title: 'The Groom', category: 'Commissions', medium: 'Graphite on paper', size: '42 × 59.4 cm', year: 2025, sketch: 'figure', orientation: 'portrait' },
  { id: 'elder', title: 'Elder', category: 'Portraits', medium: 'Graphite on paper', size: '29.7 × 42 cm', year: 2023, sketch: 'portrait', orientation: 'portrait' },
  { id: 'gesture-03', title: 'Gesture Study', category: 'Studies', medium: 'Pencil on paper', size: '21 × 29.7 cm', year: 2023, sketch: 'figure', orientation: 'portrait' },
  { id: 'gaze', title: 'Gaze', category: 'Commissions', medium: 'Graphite on paper', size: '42 × 29.7 cm', year: 2025, sketch: 'eye', orientation: 'landscape' },
]
