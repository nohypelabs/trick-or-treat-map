"use client";

import { useState } from "react";
import type { CandyEntry, House } from "../lib/types";

interface CandyLogProps {
  houses: House[];
  entries: CandyEntry[];
  selectedHouseId: string;
  onSelectHouse: (houseId: string) => void;
  onAdd: (houseId: string, name: string, qty: number) => void;
  onDelete: (entryId: string) => void;
}

export default function CandyLog({
  houses,
  entries,
  selectedHouseId,
  onSelectHouse,
  onAdd,
  onDelete,
}: CandyLogProps) {
  const [name, setName] = useState("");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");

  const totals = new Map<string, number>();
  let totalCount = 0;
  for (const e of entries) {
    totals.set(e.name, (totals.get(e.name) ?? 0) + e.qty);
    totalCount += e.qty;
  }

  const houseName = (id: string): string =>
    houses.find((h) => h.id === id)?.label ?? "Unknown house";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedHouseId === "") {
      setError("Pick a house first.");
      return;
    }
    if (name.trim() === "") {
      setError("What candy was it?");
      return;
    }
    if (qty < 1) {
      setError("Quantity must be at least 1.");
      return;
    }
    onAdd(selectedHouseId, name.trim(), qty);
    setName("");
    setQty(1);
    setError("");
  };

  return (
    <section
      aria-label="Candy log"
      className="rounded-2xl border border-violet-800 bg-[#241533] p-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-zinc-100">🍬 Candy log</h2>
        <span className="rounded-full bg-violet-900 px-2 py-1 text-xs font-semibold text-violet-200">
          {totalCount} piece{totalCount === 1 ? "" : "s"}
        </span>
      </div>

      <form onSubmit={submit} className="mt-3 space-y-2">
        <label className="block text-sm font-semibold text-zinc-200" htmlFor="candy-house">
          House
        </label>
        <select
          id="candy-house"
          value={selectedHouseId}
          onChange={(e) => onSelectHouse(e.target.value)}
          className="min-h-12 w-full rounded-lg border border-violet-700 bg-[#1a1025] px-3 py-2 text-base text-zinc-100"
        >
          <option value="">— Pick a house —</option>
          {houses.map((h) => (
            <option key={h.id} value={h.id}>
              {h.label}
            </option>
          ))}
        </select>
        <div className="flex gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Candy name (e.g. Snickers)"
            aria-label="Candy name"
            className="min-h-12 min-w-0 flex-1 rounded-lg border border-violet-700 bg-[#1a1025] px-3 py-2 text-base text-zinc-100 placeholder:text-zinc-500"
          />
          <input
            type="number"
            min={1}
            max={99}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            aria-label="Quantity"
            className="min-h-12 w-20 rounded-lg border border-violet-700 bg-[#1a1025] px-3 py-2 text-center text-base text-zinc-100"
          />
        </div>
        {error && <p className="text-sm font-medium text-red-400">{error}</p>}
        <button
          type="submit"
          className="min-h-12 w-full rounded-xl bg-orange-500 px-4 py-3 font-bold text-white hover:bg-orange-400"
        >
          + Log candy
        </button>
      </form>

      {entries.length > 0 && (
        <>
          <div className="mt-4 flex flex-wrap gap-2">
            {[...totals.entries()]
              .sort((a, b) => b[1] - a[1])
              .map(([candyName, count]) => (
                <span
                  key={candyName}
                  className="rounded-full border border-orange-500/50 bg-orange-500/10 px-3 py-1 text-sm font-semibold text-orange-200"
                >
                  {candyName} × {count}
                </span>
              ))}
          </div>
          <ul className="mt-3 space-y-1">
            {[...entries]
              .sort((a, b) => b.at - a.at)
              .map((e) => (
                <li
                  key={e.id}
                  className="flex items-center gap-2 rounded-xl border border-violet-800 bg-[#1a1025] px-3 py-2 text-sm"
                >
                  <span className="min-w-0 flex-1 text-zinc-200">
                    <strong>{e.name}</strong> × {e.qty} · {houseName(e.houseId)}
                  </span>
                  <button
                    type="button"
                    aria-label={`Delete ${e.name} entry`}
                    onClick={() => onDelete(e.id)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-violet-700 text-red-300"
                  >
                    ✕
                  </button>
                </li>
              ))}
          </ul>
        </>
      )}
    </section>
  );
}
