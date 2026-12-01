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

**Adding a drawing:** put the phone photo in `assets/originals/`, add an entry to `ART` in
`scripts/process-art.py` (four corners of the drawing as % of the photo, plus optional `trim`/`erase`),
then run `python3 -I scripts/process-art.py <slug>` (needs Pillow + numpy). It straightens and crops the
drawing, evens out the lighting, sets clean paper and deep blacks, and writes `public/art/<slug>.webp`
(1600px) and `<slug>-800.webp`. Add the piece to `src/data/artworks.ts` with the printed `ratio`.

**Adding a real film:** set `youtubeId` (the part after `v=` in the YouTube URL), or put an `.mp4` in
`public/films/` and set `src`. The poster image is pulled from YouTube automatically. Films without either
show a "coming soon" slate.

**Prices:** set `price` on a service to a number (e.g. `50000`) to show "From ₦50,000"; `null` shows "Price on request".

The About page bio (`src/pages/About.tsx`) is placeholder copy — replace it with Tosin's own words.
The contact form opens the visitor's email app (no backend yet).

## Design

Apple product-page conventions: SF Pro system font (Inter fallback), black and #f5f5f7 sections,
rounded tiles, pill buttons. Tokens live at the top of `src/index.css`.
