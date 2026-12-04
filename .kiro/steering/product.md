# Product — Trick-or-Treat Map

## What it is

Trick-or-Treat Map is a client-side-only Halloween trick-or-treating planner.
Families open it on Halloween night, see their neighborhood on an interactive
map, and plan a walking route from house to house. No account, no server, no
API key — all data lives in the browser (localStorage).

## Who it is for

- Parents planning a safe trick-or-treating route with kids.
- Neighbors who want to signal what their house offers (candy type,
  allergy-friendly / Teal Pumpkin options, scare level).
- Kids (with a parent) tracking their candy haul.

## Core features

1. **Interactive neighborhood map** — Leaflet + OpenStreetMap tiles, centered on
   the user's location (with a sensible default fallback). Pan/zoom, click to
   add a house.
2. **House markers** — each house records candy type, Teal Pumpkin
   (allergy-friendly) status, and scare level (0–3). Marker color/icon
   reflects its status at a glance.
3. **Walking route planner** — pick houses to visit, order them into a walking
   route, see total distance and estimated walking time.
4. **Halloween countdown** — live countdown to Halloween night (Oct 31,
   18:00 local time).
5. **Safety checklist** — pre-walk checklist (flashlight, reflective gear,
   buddy system, check candy before eating, etc.).
6. **Candy log** — log what was collected per house; running totals by candy
   type.

## Tone and language

- UI in English. Playful Halloween tone (spooky but family-friendly), never
  gory. Emojis used sparingly, only for candy/house icons.
- Mobile-first: the primary device is a parent's phone on the street at night.
  Dark-friendly map styling, big tap targets, high contrast.

## Out of scope (v1)

- No user accounts, no backend, no sharing between devices.
- No real addresses / geocoding of other people's homes — houses are
  user-placed pins.
- No ads, no analytics, no tracking.
