# Tasks — Trick-or-Treat Map

> Work top to bottom. Each task is small and verifiable. Do not skip the
> checkpoint tasks (build/lint) — the Devpost submission needs a green build.

## Phase A — Foundation

- [ ] 1. Install map dependencies
  - Install `leaflet`, `react-leaflet`, `@types/leaflet`.
  - _Verify:_ `npm ls leaflet react-leaflet` shows the packages.
- [ ] 2. Create the data layer (`lib/`)
  - `lib/types.ts` — `House`, `CandyEntry`, `CandyType` per design.md.
  - `lib/storage.ts` — typed load/save with versioned key `totm:v1`,
    try/catch around localStorage.
  - `lib/geo.ts` — `haversineMeters`, `walkingMinutes` (5 km/h).
  - `lib/halloween.ts` — `nextHalloween`, countdown parts.
  - _Verify:_ `npx tsc --noEmit` passes.

## Phase B — Map + houses

- [ ] 3. Build `MapView` (client-only, dynamic import, `ssr: false`)
  - OSM tile layer with attribution; geolocation centering with fallback.
  - Click on empty map → callback with lat/lng.
  - _Verify:_ map renders in dev, tiles load, no SSR errors.
- [ ] 4. House markers + popup
  - `divIcon` markers (teal for Teal Pumpkin, scare badge 0–3).
  - Popup: details + Edit / Delete / Add to route / Log candy.
  - _Verify:_ add a house via map click, marker appears, popup works.
- [ ] 5. `HouseForm` (add/edit)
  - Label (required), candy checkboxes, Teal Pumpkin toggle, scare 0–3,
    notes. Save persists to localStorage.
  - _Verify:_ create, edit, and delete a house; reload keeps data.

## Phase C — Route planner

- [ ] 6. `RoutePanel` + polyline
  - Add/remove/reorder stops (up/down buttons), clear all.
  - Polyline through stops in order; distance + walking time footer.
  - _Verify:_ 3-stop route shows a line and correct totals.

## Phase D — Panels

- [ ] 7. `Countdown` to Halloween night (Oct 31, 18:00 local; rolls to
  next year after).
  - _Verify:_ shows live ticking days/hours/mins/secs.
- [ ] 8. `SafetyChecklist` (6 items, persisted, reset button).
  - _Verify:_ check items, reload, state kept.
- [ ] 9. `CandyLog` (add per house, totals by candy, delete entry).
  - _Verify:_ log entries, totals add up, delete works.

## Phase E — Polish + ship

- [ ] 10. Layout + styling pass
  - Mobile-first layout: map on top, panels below; desktop side-by-side.
  - Halloween palette (deep violet, pumpkin orange, teal accent), big tap
    targets, high contrast for night use.
- [ ] 11. Checkpoint: `npm run lint` passes, `npm run build` passes.
- [ ] 12. Seed demo data (3–4 sample houses near the default center) behind
  a "Load demo houses" button — only when the user has zero houses.
- [ ] 13. Final check: fresh `npm run build`, open production build,
  click through every feature once.
- [ ] 14. Deploy (Vercel) + record the live URL for the Devpost submission.
