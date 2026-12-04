"use client";

import { formatDistance, formatDuration, haversineMeters, walkingMinutes } from "../lib/geo";
import type { House } from "../lib/types";

interface RoutePanelProps {
  houses: House[];
  route: string[];
  onMove: (index: number, direction: -1 | 1) => void;
  onRemove: (houseId: string) => void;
  onClear: () => void;
  onOptimize: () => void;
}

export default function RoutePanel({
  houses,
  route,
  onMove,
  onRemove,
  onClear,
  onOptimize,
}: RoutePanelProps) {
  const byId = new Map(houses.map((h) => [h.id, h]));
  const stops = route
    .map((id) => byId.get(id))
    .filter((h): h is House => h !== undefined);

  let totalMeters = 0;
  for (let i = 1; i < stops.length; i++) {
    totalMeters += haversineMeters(
      { lat: stops[i - 1].lat, lng: stops[i - 1].lng },
      { lat: stops[i].lat, lng: stops[i].lng },
    );
  }
  const totalMinutes = walkingMinutes(totalMeters);

  return (
    <section
      aria-label="Route planner"
      className="rounded-2xl border border-violet-800 bg-[#241533] p-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-zinc-100">🗺️ Tonight&apos;s route</h2>
        <span className="rounded-full bg-violet-900 px-2 py-1 text-xs font-semibold text-violet-200">
          {stops.length} stop{stops.length === 1 ? "" : "s"}
        </span>
      </div>

      {stops.length === 0 ? (
        <p className="mt-3 text-sm leading-6 text-zinc-400">
          No stops yet. Tap a house marker on the map and choose{" "}
          <strong className="text-zinc-200">“Add to route”</strong> to start
          planning your walk.
        </p>
      ) : (
        <ol className="mt-3 space-y-2">
          {stops.map((house, i) => (
            <li
              key={house.id}
              className="flex items-center gap-2 rounded-xl border border-violet-800 bg-[#1a1025] p-2"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white">
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-zinc-100">
                  {house.tealPumpkin ? "🩵 " : "🎃 "}
                  {house.label}
                </span>
                <span className="block text-xs text-zinc-400">
                  {i === 0
                    ? "Start here"
                    : `${formatDistance(
                        haversineMeters(
                          { lat: stops[i - 1].lat, lng: stops[i - 1].lng },
                          { lat: house.lat, lng: house.lng },
                        ),
                      )} from previous stop`}
                </span>
              </span>
              <span className="flex shrink-0 gap-1">
                <button
                  type="button"
                  aria-label={`Move ${house.label} earlier`}
                  disabled={i === 0}
                  onClick={() => onMove(i, -1)}
                  className="flex h-11 w-9 items-center justify-center rounded-lg border border-violet-700 text-zinc-200 disabled:opacity-30"
                >
                  ↑
                </button>
                <button
                  type="button"
                  aria-label={`Move ${house.label} later`}
                  disabled={i === stops.length - 1}
                  onClick={() => onMove(i, 1)}
                  className="flex h-11 w-9 items-center justify-center rounded-lg border border-violet-700 text-zinc-200 disabled:opacity-30"
                >
                  ↓
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${house.label} from route`}
                  onClick={() => onRemove(house.id)}
                  className="flex h-11 w-9 items-center justify-center rounded-lg border border-violet-700 text-red-300"
                >
                  ✕
                </button>
              </span>
            </li>
          ))}
        </ol>
      )}

      {stops.length >= 2 && (
        <p className="mt-3 rounded-xl bg-violet-900/60 px-3 py-2 text-sm font-semibold text-violet-100">
          🚶 Total: {formatDistance(totalMeters)} · about{" "}
          {formatDuration(totalMinutes)} on foot
        </p>
      )}

      {stops.length > 0 && (
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={onOptimize}
            disabled={stops.length < 3}
            className="min-h-11 flex-1 rounded-xl border border-teal-500 bg-teal-500/10 px-3 py-2 text-sm font-semibold text-teal-200 disabled:opacity-40"
          >
            ✨ Optimize order
          </button>
          <button
            type="button"
            onClick={onClear}
            className="min-h-11 rounded-xl border border-violet-700 px-3 py-2 text-sm font-semibold text-zinc-300"
          >
            Clear all
          </button>
        </div>
      )}
    </section>
  );
}
