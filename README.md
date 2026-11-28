# Century 21 — homepage replica

Next.js 16 (App Router) · TypeScript · Tailwind CSS 3.4 · Glide.js 3 — built from `design-system-century21.md`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (type-checks)
npm run lint
```

## Layout

| Path | What |
| --- | --- |
| `tailwind.config.ts` | Tokens from spec §6.2 (+ `v-*` colours bound to the dark-mode CSS variables) |
| `src/app/globals.css` | Theme variables (light / `body.dark`), heading scale, hero gradient, diagonal triangle, drawer, bullets |
| `src/lib/glide.ts` | `useGlide` hook + the site's `pick()` breakpoint logic (read once on load) |
| `src/components/` | Header, MenuDrawer, hero/*, properties/*, MapSearchSection, CitySlider, SellSection, AgentsCarousel, AboutSection, Testimonials, Footer, FestiveBadge |
| `src/data/mockData.ts` | Listings, categories, cities, agents, testimonials, nav (all fictional) |
| `src/data/albaniaMap.ts` | Generated simplified map (Natural Earth outline + approximate qark cells) |

## Stand-ins to replace with real assets

- Logo and C21 seal are text/SVG stand-ins; `footer.png` is an SVG pattern.
- Photos are Unsplash placeholders. Hero photos get `brightness(.7)` to approximate the darker originals — remove with real images.
- City-slider background has a dark tint for legibility (same reason).
- Phone number, agent names, listings and prices are placeholders.
- Language switch is visual only (no i18n); links point to the live site's routes, which don't exist here yet.
- `siteConfig.festiveBadge.enabled` toggles the seasonal 28 Nëntori badge.
