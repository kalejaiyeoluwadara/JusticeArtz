# Justice Media — Oyegunle Tosin

Portfolio site for Tosin's pencil drawings and films. React + Vite + TypeScript, React Router.

```bash
pnpm install
pnpm dev       # local dev server
pnpm build     # type-check + production build into dist/
```

## Everything is a template — swap content in `src/data/`

| File | What it controls |
| --- | --- |
| `src/data/site.ts` | Name, email, phone, WhatsApp, social links (lines marked `TODO`) |
| `src/data/artworks.ts` | Drawings: title, category, medium, size, year |
| `src/data/films.ts` | Films: title, type, client, runtime, YouTube ID |
| `src/data/services.ts` | Service tiers, prices (Naira), process steps, FAQs |

**Adding a real drawing:** put the scan in `public/art/` and set `image: '/art/your-file.jpg'` on the artwork.
Until then, each frame shows a generated pencil-sketch placeholder (`src/components/Sketch.tsx`).

**Adding a real film:** set `youtubeId` (the part after `v=` in the YouTube URL), or put an `.mp4` in
`public/films/` and set `src`. The poster image is pulled from YouTube automatically. Films without either
show a "coming soon" slate.

**Prices:** set `price` on a service to a number (e.g. `50000`) to show "From ₦50,000"; `null` shows "Price on request".

The About page bio (`src/pages/About.tsx`) is placeholder copy — replace it with Tosin's own words.
The contact form opens the visitor's email app (no backend yet).

## Design

"Graphite & Tungsten": a gallery wall at night. Gloock (display), Hanken Grotesk (body),
JetBrains Mono (wall labels and timecodes). Tokens live at the top of `src/index.css`.
