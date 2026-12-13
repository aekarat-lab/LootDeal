# LootDeal

A Thai-language game price comparison frontend, built with React, Vite, TypeScript, Tailwind CSS, React Router, Lucide, and Recharts.

## Run

```sh
npm install
npm run dev
```

Production check: `npm run build`. Preview: `npm run preview`.

The homepage follows the supplied dark/orange reference. Routes include `/game/:slug`, `/search`, `/deals`, `/new`, `/wishlist`, and `/login`.

## Prototype data

`src/data/games.ts` exposes `gameRepository`, the seam for a future API. Eleven games include platform/edition-specific mock offers. Prices, stock, history and edition availability are illustrative, not live commercial information. Outbound links open store search pages; verify real availability there. New catalog entries are ordered by demo catalog ID, not claimed release dates.

Wishlist and price targets persist in localStorage. There is no authentication or notification backend; the login page explicitly communicates this. Game artwork and Thai fonts are bundled locally in public/.

## Browser verification

With the dev server running, run `node scripts/verify.mjs`. It uses installed Google Chrome through Playwright and saves desktop/mobile screenshots under `test-results/`.

Run `node scripts/verify-discovery.mjs` for autoplay timing, hover pause/resume, manual slide controls, follow persistence, upcoming/news routes, error/retry/empty states, and responsive checks from 320 to 1440 pixels.

## Homepage discovery update

The original header, hero height, popular cards, and sale section are retained. The hero crossfades every six seconds (600 ms transition), pauses on hover or keyboard focus, and includes an explicit pause button. Reduced-motion preference disables autoplay initially.

Coming Soon and news follow the sale section. `/upcoming` lists upcoming games and can filter followed titles; `/upcoming/:slug` shows release information and publisher sources. `/news` and `/news/:slug` show dated publisher news summaries with source links. `/new` still provides the existing catalog view.

`src/services/catalog.ts` returns normalized domain data through async methods; `useResource` provides loading, retryable error, and empty states. Replace service implementations to connect a real API without adding credentials or network logic to UI components. `src/services/follows.ts` provides a shared localStorage follow repository and hook, independently of the existing wishlist.

Upcoming dates and platform information are a manually verified snapshot as of September 23, 2026, with source URLs in `src/data/discovery.ts`. Unconfirmed release dates display Coming Soon; unverified platforms are not inferred. News is a sourced snapshot, not a live feed. Official artwork is downloaded locally using `scripts/discovery-assets.mjs`.

## Price history

The detail page uses a responsive Recharts line chart with 1M, 3M, 6M (default), 1Y, and all-history filters. `src/types/priceHistory.ts` defines dated price/store entries; `src/data/priceHistory.ts` contains explicitly simulated observations; `src/services/priceHistory.ts` is the API replacement boundary. Platform and edition changes load the corresponding history. The all-time low is calculated from the full valid history, with its date and a green chart marker when inside the selected period. Calendar filters use Thailand's current date. Hades demonstrates the unavailable-history state.

Run `node scripts/verify-history.mjs` with the development server running to check date windows, minimum calculations, tooltip fields, platform/edition switching, empty state, and all four requested responsive widths.

