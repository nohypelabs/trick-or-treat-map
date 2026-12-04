"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { PopupAction } from "../components/MapView";
import HouseForm from "../components/HouseForm";
import type { HouseFormValues } from "../components/HouseForm";
import RoutePanel from "../components/RoutePanel";
import Countdown from "../components/Countdown";
import SafetyChecklist from "../components/SafetyChecklist";
import CandyLog from "../components/CandyLog";
import { store } from "../lib/storage";
import { demoHouses } from "../lib/seed";
import { haversineMeters } from "../lib/geo";
import { DEFAULT_CENTER, DEFAULT_ZOOM } from "../lib/types";
import type { CandyEntry, ChecklistState, House, Route } from "../lib/types";

const MapView = dynamic(() => import("../components/MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#1a1025] text-zinc-400">
      🎃 Loading the neighborhood map…
    </div>
  ),
});

type FormState =
  | { mode: "new"; lat: number; lng: number }
  | { mode: "edit"; house: House }
  | null;

export default function Home() {
  const [houses, setHouses] = useState<House[]>([]);
  const [route, setRoute] = useState<Route>([]);
  const [checklist, setChecklist] = useState<ChecklistState>({});
  const [candyLog, setCandyLog] = useState<CandyEntry[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [form, setForm] = useState<FormState>(null);
  const [logHouseId, setLogHouseId] = useState("");
  const [geoFailed, setGeoFailed] = useState(false);
  const candyLogRef = useRef<HTMLDivElement | null>(null);

  // Load persisted state once, after mount. This is intentionally a
  // browser-only read: localStorage does not exist during the server
  // render, so reading it in an effect is the only way to avoid a
  // hydration mismatch. (react-hooks/set-state-in-effect is disabled for
  // this file: the rule's recommended useSyncExternalStore would require
  // restructuring all four state slices for no behavioral gain.)
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setHouses(store.loadHouses());
    setRoute(store.loadRoute());
    setChecklist(store.loadChecklist());
    setCandyLog(store.loadCandyLog());
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Persist on change (only after the initial load).
  useEffect(() => {
    if (loaded) store.saveHouses(houses);
  }, [houses, loaded]);
  useEffect(() => {
    if (loaded) store.saveRoute(route);
  }, [route, loaded]);
  useEffect(() => {
    if (loaded) store.saveChecklist(checklist);
  }, [checklist, loaded]);
  useEffect(() => {
    if (loaded) store.saveCandyLog(candyLog);
  }, [candyLog, loaded]);

  const saveHouse = (values: HouseFormValues) => {
    if (form?.mode === "edit") {
      const id = form.house.id;
      setHouses((prev) =>
        prev.map((h) => (h.id === id ? { ...h, ...values } : h)),
      );
    } else if (form?.mode === "new") {
      const house: House = {
        id: crypto.randomUUID(),
        lat: form.lat,
        lng: form.lng,
        ...values,
        createdAt: Date.now(),
      };
      setHouses((prev) => [...prev, house]);
    }
    setForm(null);
  };

  const deleteHouse = (house: House) => {
    setHouses((prev) => prev.filter((h) => h.id !== house.id));
    setRoute((prev) => prev.filter((id) => id !== house.id));
    setCandyLog((prev) => prev.filter((e) => e.houseId !== house.id));
  };

  const handlePopupAction = (action: PopupAction, house: House) => {
    if (action === "edit") {
      setForm({ mode: "edit", house });
    } else if (action === "delete") {
      if (
        window.confirm(`Delete "${house.label}"? This also removes it from your route and candy log.`)
      ) {
        deleteHouse(house);
      }
    } else if (action === "toggle-route") {
      setRoute((prev) =>
        prev.includes(house.id)
          ? prev.filter((id) => id !== house.id)
          : [...prev, house.id],
      );
    } else if (action === "log-candy") {
      setLogHouseId(house.id);
      candyLogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const moveStop = (index: number, direction: -1 | 1) => {
    setRoute((prev) => {
      const next = [...prev];
      const target = index + direction;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  /** Reorders the route with a nearest-neighbor pass starting at the first stop. */
  const optimizeRoute = () => {
    setRoute((prev) => {
      if (prev.length < 3) return prev;
      const byId = new Map(houses.map((h) => [h.id, h]));
      const ordered: string[] = [prev[0]];
      const remaining = new Set(prev.slice(1));
      while (remaining.size > 0) {
        const last = byId.get(ordered[ordered.length - 1]);
        if (!last) break;
        let best: string | null = null;
        let bestDist = Infinity;
        for (const id of remaining) {
          const h = byId.get(id);
          if (!h) continue;
          const d = haversineMeters(
            { lat: last.lat, lng: last.lng },
            { lat: h.lat, lng: h.lng },
          );
          if (d < bestDist) {
            bestDist = d;
            best = id;
          }
        }
        if (best === null) break;
        ordered.push(best);
        remaining.delete(best);
      }
      return ordered;
    });
  };

  const toggleChecklist = (id: string) => {
    setChecklist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const addCandy = (houseId: string, name: string, qty: number) => {
    setCandyLog((prev) => [
      ...prev,
      { id: crypto.randomUUID(), houseId, name, qty, at: Date.now() },
    ]);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#1a1025] text-zinc-100">
      <header className="border-b border-violet-900 bg-[#241533] px-4 py-4 sm:px-6">
        <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
          🎃 Trick-or-Treat Map
        </h1>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-zinc-400">
          Plan a safe Halloween walk: drop houses on the map, mark what treats
          they give (including allergy-friendly Teal Pumpkin houses), and build
          your route. Everything is saved in your browser — no account needed.
        </p>
      </header>

      {geoFailed && (
        <div className="bg-amber-500/15 px-4 py-2 text-sm text-amber-200 sm:px-6">
          📍 Location access was not granted — showing a default neighborhood.
          Click anywhere on the map to add your own houses.
        </div>
      )}

      <main className="mx-auto grid w-full max-w-7xl flex-1 gap-4 p-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="flex flex-col gap-4">
          {loaded && houses.length === 0 && (
            <div className="rounded-2xl border border-orange-500/40 bg-[#241533] p-4">
              <h2 className="text-lg font-bold">👻 No houses on the map yet</h2>
              <p className="mt-1 text-sm leading-6 text-zinc-400">
                Click anywhere on the map to add a house, or load four demo
                houses to explore the app right away.
              </p>
              <button
                type="button"
                onClick={() => setHouses(demoHouses())}
                className="mt-3 min-h-12 rounded-xl bg-orange-500 px-4 py-3 font-bold text-white hover:bg-orange-400"
              >
                Load demo houses
              </button>
            </div>
          )}

          <div className="h-[60vh] overflow-hidden rounded-2xl border border-violet-800 lg:h-[calc(100vh-11rem)] lg:sticky lg:top-4">
            <MapView
              houses={houses}
              route={route}
              center={DEFAULT_CENTER}
              zoom={DEFAULT_ZOOM}
              onMapClick={(lat, lng) => setForm({ mode: "new", lat, lng })}
              onPopupAction={handlePopupAction}
              onGeolocated={(ok) => setGeoFailed(!ok)}
            />
          </div>
          <p className="text-xs text-zinc-500">
            Map data © OpenStreetMap contributors. Tap the map to add a house;
            tap a 🎃 marker for details. Your houses, route, checklist, and
            candy log are stored only in this browser.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <Countdown />
          <RoutePanel
            houses={houses}
            route={route}
            onMove={moveStop}
            onRemove={(id) => setRoute((prev) => prev.filter((x) => x !== id))}
            onClear={() => setRoute([])}
            onOptimize={optimizeRoute}
          />
          <SafetyChecklist
            state={checklist}
            onToggle={toggleChecklist}
            onReset={() => setChecklist({})}
          />
          <div ref={candyLogRef} className="scroll-mt-4">
            <CandyLog
              houses={houses}
              entries={candyLog}
              selectedHouseId={logHouseId}
              onSelectHouse={setLogHouseId}
              onAdd={addCandy}
              onDelete={(id) =>
                setCandyLog((prev) => prev.filter((e) => e.id !== id))
              }
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-violet-900 px-4 py-3 text-center text-xs text-zinc-500 sm:px-6">
        Trick-or-Treat Map — built for Kiroween 2026 (Costume Contest). Happy
        haunting! 🎃
      </footer>

      {form && (
        <HouseForm
          key={form.mode === "edit" ? form.house.id : `new-${form.lat}-${form.lng}`}
          house={form.mode === "edit" ? form.house : null}
          lat={form.mode === "edit" ? form.house.lat : form.lat}
          lng={form.mode === "edit" ? form.house.lng : form.lng}
          onSave={saveHouse}
          onClose={() => setForm(null)}
        />
      )}
    </div>
  );
}
