# Design — Trick-or-Treat Map

## Overview

A single-page Next.js app. The map is the hero; planning panels sit beside
(below on mobile) it. All state lives in the browser. Leaflet runs only on
the client.

## Architecture

```
page.tsx (client shell)
  ├── state: houses, route, checklist, candyLog (useState + useEffect load/save)
  ├── <MapView>          (dynamic import, ssr: false)
  │     ├── TileLayer (OSM, with attribution)
  │     ├── <HouseMarker> per house
  │     └── Polyline for the route
  ├── <HouseForm>        (add/edit, modal or side panel)
  ├── <RoutePanel>
  ├── <Countdown>
  ├── <SafetyChecklist>
  └── <CandyLog>
lib/storage.ts  — typed localStorage (versioned key, e.g. "totm:v1")
lib/types.ts    — House, RouteStop, CandyEntry, ChecklistItem
lib/geo.ts      — haversineMeters(a, b), walkingMinutes(meters)
lib/halloween.ts — nextHalloween(from: Date), countdownParts(target)
```

## Data model

```ts
type CandyType = "chocolate" | "gummies" | "chips" | "fruit" | "non-food" | "other";

interface House {
  id: string;            // crypto.randomUUID()
  lat: number;
  lng: number;
  label: string;         // e.g. "The Smiths"
  candy: CandyType[];
  tealPumpkin: boolean;  // allergy-friendly / non-food treats
  scareLevel: 0 | 1 | 2 | 3;
  notes?: string;
  createdAt: number;     // epoch ms
}

interface CandyEntry {
  id: string;
  houseId: string;
  name: string;
  qty: number;
  at: number;            // epoch ms
}

// Route = ordered array of house ids: string[]
// Checklist = Record<checklistItemId, boolean>
```

## Components

### MapView

- `next/dynamic(() => import("./MapView"), { ssr: false })` from `page.tsx`.
- Imports `leaflet/dist/leaflet.css` and fixes the default marker icon paths
  (Leaflet's default icon URLs break under bundlers — use `L.Icon.Default`
  mergeOptions or custom divIcons).
- Map click → `onMapClick(latlng)` opens the house form.
- Marker: `L.divIcon` with a colored dot + scare badge; teal when
  `tealPumpkin` is true.
- Route polyline: purple, weight 4, dashed.

### HouseForm

- Fields: label, candy checkboxes, Teal Pumpkin toggle, scare level
  (0–3 segmented control), notes. Save / Cancel. Validation: label required.

### RoutePanel

- Ordered list of stops with drag-or-button reorder (up/down buttons — simple
  and reliable on mobile), remove per stop, clear all.
- Footer: total distance + walking time, computed from `lib/geo`.

### Countdown

- `setInterval` 1s tick; renders `Xd Xh Xm Xs` to next Halloween
  (Oct 31 18:00 local). After that date, targets next year.

### SafetyChecklist

- Six fixed items, checkboxes, persisted; "Reset" button.

### CandyLog

- Add entry: pick house (select), candy name (text), qty (number).
- List grouped by candy name with totals; delete per entry.

## Styling

- Tailwind v4. Dark purple/orange Halloween palette: deep violet background
  (`#1a1025`-ish), pumpkin orange accent (`#f97316`), teal accent for
  Teal Pumpkin (`#14b8a6`).
- Map container: rounded corners, fixed height on mobile (`60vh`), full height
  on desktop beside panels.
- Panels: cards with `rounded-2xl`, subtle border, readable at night.

## Correctness notes

- Geolocation: `navigator.geolocation.getCurrentPosition` with timeout;
  failure → default center (a generic neighborhood, e.g. lat 37.7749,
  lng -122.4194) and a non-blocking notice.
- localStorage: wrap in try/catch (private mode can throw); version keys so
  future schema changes can migrate.
- Leaflet + React 19: use `react-leaflet` v5 (compatible with React 19) or
  plain Leaflet with `useEffect` + `useRef`. Prefer plain Leaflet if
  `react-leaflet` fights the Next.js 16 bundler.
