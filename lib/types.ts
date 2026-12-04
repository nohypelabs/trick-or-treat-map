export type CandyType =
  | "chocolate"
  | "gummies"
  | "chips"
  | "fruit"
  | "non-food"
  | "other";

export const CANDY_TYPES: { value: CandyType; label: string }[] = [
  { value: "chocolate", label: "Chocolate" },
  { value: "gummies", label: "Gummies" },
  { value: "chips", label: "Chips & snacks" },
  { value: "fruit", label: "Fruit" },
  { value: "non-food", label: "Non-food treats" },
  { value: "other", label: "Other" },
];

export interface House {
  id: string;
  lat: number;
  lng: number;
  label: string;
  candy: CandyType[];
  tealPumpkin: boolean; // allergy-friendly / non-food treats (Teal Pumpkin Project)
  scareLevel: 0 | 1 | 2 | 3;
  notes?: string;
  createdAt: number; // epoch ms
}

export interface CandyEntry {
  id: string;
  houseId: string;
  name: string;
  qty: number;
  at: number; // epoch ms
}

/** Route = ordered array of house ids. */
export type Route = string[];

/** Checklist state: item id -> checked. */
export type ChecklistState = Record<string, boolean>;

export interface ChecklistItem {
  id: string;
  label: string;
}

export const SAFETY_ITEMS: ChecklistItem[] = [
  { id: "flashlight", label: "Bring a flashlight" },
  { id: "reflective", label: "Wear reflective clothing" },
  { id: "buddy", label: "Stay with a buddy" },
  { id: "sidewalk", label: "Stay on sidewalks" },
  { id: "check-candy", label: "Check candy before eating" },
  { id: "phone", label: "Carry a charged phone" },
];

/** Default neighborhood view (San Francisco) when geolocation is unavailable. */
export const DEFAULT_CENTER = { lat: 37.7749, lng: -122.4194 };
export const DEFAULT_ZOOM = 16;
