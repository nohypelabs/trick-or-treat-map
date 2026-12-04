# Structure — Trick-or-Treat Map

```
trick-or-treat-map/
├── app/
│   ├── layout.tsx          # Root layout: metadata, fonts, globals.css
│   ├── page.tsx            # Home: map + panels (client component shell)
│   └── globals.css         # Tailwind import + Leaflet CSS overrides
├── components/
│   ├── MapView.tsx         # Leaflet map (dynamic import, ssr: false)
│   ├── HouseMarker.tsx     # Marker rendering per house status
│   ├── HouseForm.tsx       # Add/edit house (candy, Teal Pumpkin, scare)
│   ├── RoutePanel.tsx      # Route list, distance, walking time
│   ├── Countdown.tsx       # Halloween countdown
│   ├── SafetyChecklist.tsx # Safety checklist
│   └── CandyLog.tsx        # Candy log + totals
├── lib/
│   ├── types.ts            # House, RouteStop, CandyEntry types
│   ├── storage.ts          # Typed localStorage read/write
│   ├── geo.ts              # Haversine distance, walking-time estimate
│   └── halloween.ts        # Next-Halloween date + countdown math
├── public/
│   └── ...                 # Static assets (favicon, icons)
├── .kiro/
│   ├── steering/           # product.md, tech.md, structure.md
│   └── specs/trick-or-treat-map/
│       ├── requirements.md
│       ├── design.md
│       └── tasks.md
└── package.json
```

## Rules

- `app/` stays thin: layout + page composition only. Logic lives in
  `components/` and `lib/`.
- One component per file. Components take typed props; no prop drilling deeper
  than two levels — lift shared state to `page.tsx` or a small hook.
- `lib/` is pure TypeScript: no React, no DOM, unit-testable.
- `.kiro/` is committed to the repo (never gitignored) — it is part of the
  Kiroween submission (spec-driven development evidence).
