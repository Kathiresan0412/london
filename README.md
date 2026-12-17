# Premier Store Locator

A responsive Premier shop locator built with Next.js App Router, TypeScript, Tailwind CSS, Leaflet and OpenStreetMap. Store records live in `src/data/stores.json`; there is no backend, database, authentication, API key or paid mapping service. The Premier Stores logo is loaded from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Premier_Stores_logo.svg).

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Store data

Edit `src/data/stores.json` to add verified shop details. Unknown information is intentionally left blank, and coordinates are resolved at runtime from each store's postcode using [postcodes.io](https://postcodes.io/). Store records remain static and are never written back to the service. Markers are only shown for stores with valid coordinates. The search postcode is geocoded in the same way, and results are sorted by straight-line distance.

The store records use the normalized postcode forms LL34 6UB, LL65 1AU, LL48 6BN, LL55 2AB, LL54 6PL and LL34 6DA. Shop names are supplied; contact details and exact street addresses remain blank until verified.

## Deploy to Vercel

1. Push the project to a Git repository and import it into Vercel, or run `npx vercel` from this directory.
2. Keep the framework preset as Next.js. No environment variables or database setup are needed.
3. Deploy. Vercel runs the standard Next.js build.

Map tiles are served by OpenStreetMap and postcode lookup is provided by postcodes.io; both require an internet connection in the browser.
