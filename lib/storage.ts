import type {
  CandyEntry,
  ChecklistState,
  House,
  Route,
} from "./types";

/**
 * Typed localStorage layer. All keys are versioned (`totm:v1:*`) so a future
 * schema change can migrate. Every read/write is wrapped in try/catch:
 * private mode and disabled storage throw instead of failing silently.
 */
const PREFIX = "totm:v1";

function load<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(`${PREFIX}:${key}`);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(`${PREFIX}:${key}`, JSON.stringify(value));
  } catch {
    // Storage full / unavailable — the app keeps working in memory.
  }
}

export const store = {
  loadHouses: (): House[] => load<House[]>("houses", []),
  saveHouses: (houses: House[]): void => save("houses", houses),

  loadRoute: (): Route => load<Route>("route", []),
  saveRoute: (route: Route): void => save("route", route),

  loadChecklist: (): ChecklistState => load<ChecklistState>("checklist", {}),
  saveChecklist: (state: ChecklistState): void => save("checklist", state),

  loadCandyLog: (): CandyEntry[] => load<CandyEntry[]>("candy-log", []),
  saveCandyLog: (entries: CandyEntry[]): void => save("candy-log", entries),
};
