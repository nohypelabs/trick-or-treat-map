# Tech — Trick-or-Treat Map

## Stack

- **Framework:** Next.js (App Router) + React + TypeScript (strict).
- **Styling:** Tailwind CSS (v4, via `@tailwindcss/turbopack`).
- **Map:** Leaflet + OpenStreetMap tiles via `react-leaflet` (client component
  only — Leaflet touches `window`, so it must be dynamically imported with
  `ssr: false`).
- **State/persistence:** React state + `localStorage` (no backend, no database).
  A small typed storage layer (`lib/storage.ts`) owns all reads/writes.
- **Dates:** plain `Date` + `Intl` APIs; no date library.
- **Deployment:** static-friendly; `next build` must pass with no errors.

## Conventions

- TypeScript strict mode. No `any` in new code; use explicit types.
- All user-facing strings in English, in one place per component (no i18n
  framework in v1).
- Client components are marked `"use client"` at the top; server components
  stay server-side. Anything touching `window`, `localStorage`, or Leaflet
  must be a client component.
- Leaflet CSS is imported once, in the map component file.
- Map tiles: OpenStreetMap standard tile layer with proper attribution
  (`© OpenStreetMap contributors`).
- No API keys anywhere. No secrets in the repo. `.env*` files are gitignored.
- Accessibility: buttons have labels, color is never the only signal (icons +
  text), tap targets ≥ 44px on mobile.

## Commands

- `npm run dev` — local dev server.
- `npm run build` — production build (must pass before submit).
- `npm run lint` — ESLint (must pass before submit).
