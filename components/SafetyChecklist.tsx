"use client";

import { SAFETY_ITEMS } from "../lib/types";
import type { ChecklistState } from "../lib/types";

interface SafetyChecklistProps {
  state: ChecklistState;
  onToggle: (id: string) => void;
  onReset: () => void;
}

export default function SafetyChecklist({ state, onToggle, onReset }: SafetyChecklistProps) {
  const done = SAFETY_ITEMS.filter((item) => state[item.id]).length;

  return (
    <section
      aria-label="Safety checklist"
      className="rounded-2xl border border-violet-800 bg-[#241533] p-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-zinc-100">🦺 Safety checklist</h2>
        <span className="rounded-full bg-violet-900 px-2 py-1 text-xs font-semibold text-violet-200">
          {done}/{SAFETY_ITEMS.length} done
        </span>
      </div>
      <ul className="mt-3 space-y-1">
        {SAFETY_ITEMS.map((item) => {
          const checked = Boolean(state[item.id]);
          return (
            <li key={item.id}>
              <label
                className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 ${
                  checked
                    ? "border-teal-500/60 bg-teal-500/10"
                    : "border-violet-800 bg-[#1a1025]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggle(item.id)}
                  className="h-5 w-5 shrink-0 accent-teal-400"
                />
                <span
                  className={`text-sm font-medium ${
                    checked ? "text-teal-100 line-through" : "text-zinc-100"
                  }`}
                >
                  {item.label}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      {done > 0 && (
        <button
          type="button"
          onClick={onReset}
          className="mt-3 min-h-11 w-full rounded-xl border border-violet-700 px-3 py-2 text-sm font-semibold text-zinc-300"
        >
          Reset checklist
        </button>
      )}
    </section>
  );
}
