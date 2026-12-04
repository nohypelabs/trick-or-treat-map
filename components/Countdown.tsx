"use client";

import { useEffect, useState } from "react";
import { countdownParts, nextHalloween } from "../lib/halloween";
import type { CountdownParts } from "../lib/halloween";

function pad(n: number): string {
  return n.toString().padStart(2, "0");
}

export default function Countdown() {
  // Initial state is static so the page prerenders deterministically.
  // The real countdown is computed in an effect after mount (Next.js 16
  // rejects `new Date()` evaluated during prerender).
  const [parts, setParts] = useState<CountdownParts>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalSeconds: 0,
  });
  const [target, setTarget] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => {
      const t = nextHalloween();
      setTarget(t);
      setParts(countdownParts(t));
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const cells: { value: string; label: string }[] = [
    { value: String(parts.days), label: "days" },
    { value: pad(parts.hours), label: "hours" },
    { value: pad(parts.minutes), label: "mins" },
    { value: pad(parts.seconds), label: "secs" },
  ];

  return (
    <section
      aria-label="Countdown to Halloween"
      className="rounded-2xl border border-orange-500/40 bg-gradient-to-br from-[#2a1535] to-[#1a1025] p-4"
    >
      <h2 className="text-lg font-bold text-zinc-100">
        🎃 Countdown to Halloween night
      </h2>
      <div className="mt-3 grid grid-cols-4 gap-2 text-center">
        {cells.map((c) => (
          <div
            key={c.label}
            className="rounded-xl border border-violet-800 bg-[#1a1025] px-1 py-3"
          >
            <div className="text-2xl font-black tabular-nums text-orange-400">
              {c.value}
            </div>
            <div className="text-xs font-medium uppercase tracking-wide text-zinc-400">
              {c.label}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-zinc-400">
        {target
          ? `Until ${target.toLocaleDateString("en-US", { month: "long", day: "numeric" })} at 6:00 PM — time to plan the route!`
          : "Until Halloween night at 6:00 PM — time to plan the route!"}
      </p>
    </section>
  );
}
