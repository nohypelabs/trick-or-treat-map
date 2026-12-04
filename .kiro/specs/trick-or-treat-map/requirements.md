# Requirements — Trick-or-Treat Map

## Introduction

Trick-or-Treat Map is a client-side Halloween planner for the Kiroween 2026
hackathon (Costume Contest category). It helps families plan a safe walking
route between neighborhood houses, see what each house offers, and track their
candy haul — with no account, no server, and no API key.

## Glossary

- **House:** a user-placed pin on the map with candy info.
- **Teal Pumpkin:** a house offering non-food / allergy-friendly treats
  (teal pumpkin on the porch).
- **Scare level:** 0 (not scary) to 3 (very scary), set per house.
- **Route:** an ordered list of houses to visit on foot.
- **Candy log:** per-house record of candy collected.

## Requirements

### 1. Interactive map

- **R1.1** The app SHALL render an interactive map (Leaflet +
  OpenStreetMap) filling the main viewport.
- **R1.2** The map SHALL center on the user's geolocation when permission is
  granted, and on a default neighborhood view otherwise.
- **R1.3** The user SHALL be able to pan and zoom the map.
- **R1.4** Clicking an empty map location SHALL open the add-house form
  pre-filled with those coordinates.

### 2. House markers

- **R2.1** Each house SHALL store: id, latitude, longitude, label, candy
  type(s), Teal Pumpkin flag, scare level (0–3), and notes.
- **R2.2** Marker appearance SHALL reflect status at a glance: Teal Pumpkin
  houses use a teal marker; scare level is shown as a badge (0–3 pumpkins).
- **R2.3** Clicking a marker SHALL show a popup with the house details and
  actions (edit, delete, add to route, log candy).
- **R2.4** The user SHALL be able to edit and delete any house.
- **R2.5** Houses SHALL persist in `localStorage` and reload on next visit.

### 3. Route planner

- **R3.1** The user SHALL be able to add houses to a route and reorder them.
- **R3.2** The route SHALL draw as a polyline connecting the stops in order.
- **R3.3** The app SHALL display total route distance (km) and estimated
  walking time (Haversine distance at 5 km/h).
- **R3.4** The user SHALL be able to remove a stop and clear the whole route.
- **R3.5** The route SHALL persist in `localStorage`.

### 4. Halloween countdown

- **R4.1** The app SHALL show a live countdown (days / hours / minutes /
  seconds) to the next Halloween night (Oct 31, 18:00 local time).
- **R4.2** After Halloween night passes, the countdown SHALL target the next
  year's Halloween.

### 5. Safety checklist

- **R5.1** The app SHALL show a safety checklist: flashlight, reflective
  clothing, stay with a buddy, stay on sidewalks, check candy before eating,
  carry a charged phone.
- **R5.2** Checklist state SHALL persist in `localStorage` and be resettable.

### 6. Candy log

- **R6.1** The user SHALL be able to log candy collected at a house (candy
  name + quantity).
- **R6.2** The app SHALL show running totals by candy type and a total count.
- **R6.3** Log entries SHALL persist in `localStorage` and be deletable.

### 7. General / non-functional

- **R7.1** The app SHALL work fully offline after first load, except map
  tiles (which need network).
- **R7.2** All UI text SHALL be in English.
- **R7.3** The app SHALL be mobile-first and usable on a phone at night
  (large tap targets, high contrast).
- **R7.4** `npm run build` and `npm run lint` SHALL pass with no errors.
- **R7.5** No API key, account, or server SHALL be required.
