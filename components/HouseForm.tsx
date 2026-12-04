"use client";

import { useState } from "react";
import { CANDY_TYPES } from "../lib/types";
import type { CandyType, House } from "../lib/types";

export interface HouseFormValues {
  label: string;
  candy: CandyType[];
  tealPumpkin: boolean;
  scareLevel: 0 | 1 | 2 | 3;
  notes: string;
}

interface HouseFormProps {
  /** Existing house being edited, or null for a new house. */
  house: House | null;
  lat: number;
  lng: number;
  onSave: (values: HouseFormValues) => void;
  onClose: () => void;
}

export default function HouseForm({ house, lat, lng, onSave, onClose }: HouseFormProps) {
  const [label, setLabel] = useState(house?.label ?? "");
  const [candy, setCandy] = useState<CandyType[]>(house?.candy ?? []);
  const [tealPumpkin, setTealPumpkin] = useState(house?.tealPumpkin ?? false);
  const [scareLevel, setScareLevel] = useState<0 | 1 | 2 | 3>(house?.scareLevel ?? 1);
  const [notes, setNotes] = useState(house?.notes ?? "");
  const [error, setError] = useState("");

  const toggleCandy = (c: CandyType) => {
    setCandy((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c],
    );
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (label.trim() === "") {
      setError("Please give the house a name.");
      return;
    }
    onSave({ label: label.trim(), candy, tealPumpkin, scareLevel, notes: notes.trim() });
  };

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-end justify-center bg-black/70 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={house ? "Edit house" : "Add a house"}
      onClick={onClose}
    >
      <form
        onSubmit={submit}
        className="w-full max-w-md rounded-2xl border border-violet-800 bg-[#241533] p-5 text-zinc-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold">
          {house ? "✏️ Edit house" : "🎃 Add a house"}
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          {lat.toFixed(5)}, {lng.toFixed(5)}
        </p>

        <label className="mt-4 block text-sm font-semibold" htmlFor="house-label">
          House name *
        </label>
        <input
          id="house-label"
          className="mt-1 w-full rounded-lg border border-violet-700 bg-[#1a1025] px-3 py-3 text-base text-zinc-100 placeholder:text-zinc-500"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="e.g. The Smiths"
          autoFocus
        />

        <fieldset className="mt-4">
          <legend className="text-sm font-semibold">What candy do they give?</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {CANDY_TYPES.map((c) => (
              <button
                key={c.value}
                type="button"
                aria-pressed={candy.includes(c.value)}
                onClick={() => toggleCandy(c.value)}
                className={`min-h-11 rounded-full border px-3 py-2 text-sm font-medium ${
                  candy.includes(c.value)
                    ? "border-orange-400 bg-orange-500 text-white"
                    : "border-violet-700 bg-[#1a1025] text-zinc-300"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-3 text-sm font-semibold">
          <input
            type="checkbox"
            checked={tealPumpkin}
            onChange={(e) => setTealPumpkin(e.target.checked)}
            className="h-5 w-5 accent-teal-400"
          />
          🩵 Teal Pumpkin — allergy-friendly / non-food treats
        </label>

        <fieldset className="mt-4">
          <legend className="text-sm font-semibold">Scare level</legend>
          <div className="mt-2 flex gap-2" role="radiogroup" aria-label="Scare level">
            {([0, 1, 2, 3] as const).map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={scareLevel === n}
                onClick={() => setScareLevel(n)}
                className={`min-h-11 flex-1 rounded-lg border px-2 py-2 text-sm font-medium ${
                  scareLevel === n
                    ? "border-orange-400 bg-orange-500 text-white"
                    : "border-violet-700 bg-[#1a1025] text-zinc-300"
                }`}
              >
                {n === 0 ? "😊 0" : `🎃 ${n}`}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="mt-4 block text-sm font-semibold" htmlFor="house-notes">
          Notes (optional)
        </label>
        <textarea
          id="house-notes"
          className="mt-1 w-full rounded-lg border border-violet-700 bg-[#1a1025] px-3 py-3 text-base text-zinc-100 placeholder:text-zinc-500"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. Ring the bell twice, dog barks"
        />

        {error && <p className="mt-3 text-sm font-medium text-red-400">{error}</p>}

        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-12 flex-1 rounded-xl border border-violet-700 px-4 py-3 font-semibold text-zinc-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="min-h-12 flex-1 rounded-xl bg-orange-500 px-4 py-3 font-bold text-white hover:bg-orange-400"
          >
            Save house
          </button>
        </div>
      </form>
    </div>
  );
}
