// Film catalogue. Set `youtubeId` (the part after "v=" in a YouTube link) or
// `src` (a self-hosted .mp4 in /public/films) to make a film playable.
// Until then the card renders as a "coming soon" video template.

export type FilmType = 'Music video' | 'Event' | 'Documentary' | 'Brand film'

export interface Film {
  id: string
  title: string
  type: FilmType
  client: string
  year: number
  runtime: string // mm:ss
  youtubeId?: string
  src?: string
  poster?: string
  tone: 'amber' | 'steel' | 'rose' | 'moss' // placeholder poster colouring
  featured?: boolean
}

export const filmTypes: FilmType[] = ['Music video', 'Event', 'Documentary', 'Brand film']

export const films: Film[] = [
  { id: 'showreel', title: 'Justice Media Showreel', type: 'Brand film', client: 'Justice Media', year: 2025, runtime: '01:48', tone: 'amber', featured: true },
  { id: 'wedding-ade', title: 'Ade & Tolu — Wedding Film', type: 'Event', client: 'Private client', year: 2025, runtime: '04:12', tone: 'rose' },
  { id: 'mv-sunset', title: 'Sunset (Official Video)', type: 'Music video', client: 'Artist name', year: 2025, runtime: '03:26', tone: 'steel' },
  { id: 'doc-market', title: 'Market Hands', type: 'Documentary', client: 'Personal project', year: 2024, runtime: '08:40', tone: 'moss' },
  { id: 'brand-cafe', title: 'Morning Ritual', type: 'Brand film', client: 'Local café', year: 2024, runtime: '00:58', tone: 'amber' },
  { id: 'event-conf', title: 'Youth Summit Recap', type: 'Event', client: 'Organisation', year: 2024, runtime: '02:30', tone: 'steel' },
]
