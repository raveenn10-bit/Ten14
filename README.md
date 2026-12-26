# Ten4Teen Restaurant, Unawatuna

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
| `components/Turntable.tsx` | Hero lazy Susan: drag, arrows, autoplay |
| `components/Home.tsx` | The other home sections |
| `components/Stretch.tsx` | Headlines that widen to fill their column (variable font width axis) |
| `components/Shell.tsx` | Header, page transitions, smooth scroll, add-to-order animation |
| `lib/menu.ts` | Chapters, colours, hero dishes, phone, address, links |
| `data/source/menu.json` | Original Uber Eats extraction. Edit this, then run `npm run menu` |
| `public/plates` | Dish cut-outs made from the supplied photos |

## Before going live

See `docs/OWNER_APPROVAL_CHECKLIST.md`. The site is set to `noindex` in `app/layout.tsx` until the owner approves prices, hours and photos.
Set `NEXT_PUBLIC_SITE_URL` to the final domain so share images resolve.

Motion respects `prefers-reduced-motion`. Website concept by Harsh Apex Digital Solutions.
