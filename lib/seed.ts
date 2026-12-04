import type { House } from "./types";

/**
 * Demo houses near the default center (San Francisco). Only offered when the
 * user has zero houses, behind a "Load demo houses" button — never auto-added.
 */
export function demoHouses(): House[] {
  const now = Date.now();
  return [
    {
      id: crypto.randomUUID(),
      lat: 37.7758,
      lng: -122.4184,
      label: "The Pumpkin House",
      candy: ["chocolate", "gummies"],
      tealPumpkin: true,
      scareLevel: 1,
      notes: "Teal pumpkin on the porch — allergy-friendly treats available.",
      createdAt: now,
    },
    {
      id: crypto.randomUUID(),
      lat: 37.7739,
      lng: -122.4201,
      label: "Haunted Mansion",
      candy: ["chocolate", "chips"],
      tealPumpkin: false,
      scareLevel: 3,
      notes: "Fog machine and spooky sounds. Not for little kids!",
      createdAt: now,
    },
    {
      id: crypto.randomUUID(),
      lat: 37.7766,
      lng: -122.4169,
      label: "The Smiths",
      candy: ["fruit", "non-food"],
      tealPumpkin: true,
      scareLevel: 0,
      notes: "Fruit cups and stickers. Very kid-friendly.",
      createdAt: now,
    },
    {
      id: crypto.randomUUID(),
      lat: 37.7728,
      lng: -122.4178,
      label: "Witch's Cottage",
      candy: ["gummies", "other"],
      tealPumpkin: false,
      scareLevel: 2,
      notes: "Homemade caramel apples (wrapped).",
      createdAt: now,
    },
  ];
}
