# Ten4teen Restaurant, Unawatuna

Marketing site with a browsable menu of 265 dishes, an order list, a booking slip, gallery and map.
Next.js (App Router), TypeScript, GSAP (ScrollTrigger, SplitText, Flip, CustomEase) and Lenis. No backend, no environment variables needed.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Where things are

| Path | What it holds |
| --- | --- |
| `components/Turntable.tsx`, `Festoon.tsx` | Hero: table facing the bay, day or night by Sri Lanka time, swinging lights |
| `components/Verbs.tsx` | Chopped, Folded, Grilled, Topped, Filled |
| `components/House.tsx`, `Reviews.tsx`, `Directions.tsx` | Services, public reviews, route from where the guest is |
| `components/Home.tsx` | Hot sizzling, menu chapters, recommended dishes (row on desktop, swipe deck on phones) |
| `components/Cinema.tsx`, `lib/media.ts`, `public/video` | The silent sizzling film: one file for wide screens, one for phones, with a still for each |
| `app/globals.css` | Hero, header, buttons, order drawer |
| `app/sections.css` | Everything below the hero and the inner pages |
| `components/TabBar.tsx` | Phone navigation |
| `lib/menu.ts` | Chapters, colours, ratings, phone, address, links |
| `lib/live.ts`, `app/api/google` | Local clock, weather, and live Google reviews and photos when `GOOGLE_PLACES_API_KEY` is set |
| `data/source/menu.json` | Original Uber Eats extraction. Edit this, then run `npm run menu` |
| `public/place` | Free-licence Unsplash photos of the area |

## Fonts

Kalnia, Viaoda Libre, Montserrat and Noto Serif Sinhala, all open licensed. They stand in for the commercial fonts Sugar and Grande. To switch to the originals, buy web licences, put the `.woff2` files in `app/fonts` and change the paths in `app/layout.tsx`.

## Before going live

See `docs/OWNER_APPROVAL_CHECKLIST.md`. The site is set to `noindex` in `app/layout.tsx` until the owner approves prices, hours and photos.
Set `NEXT_PUBLIC_SITE_URL` to the final domain so share images resolve.

Motion respects `prefers-reduced-motion`. Website concept by Harsh Apex Digital Solutions.
