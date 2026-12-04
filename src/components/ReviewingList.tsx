"use client";
import { useMemo, useState } from "react";

export type ReviewEntry = { year: number; venue: string; role: string; url: string | null };

const listYears = (ys: number[]) => (ys.length <= 1 ? String(ys[0] ?? "") : `${ys.slice(0, -1).join(", ")} and ${ys[ys.length - 1]}`);

/**
 * Reviewing record, read the way it is usually told: one row per year, the venues of that
 * year beside it. Selecting a venue (pointer, keyboard or tap) picks it out in every year,
 * so continuity across years is visible at a glance.
 */
export default function ReviewingList({ entries }: { entries: ReviewEntry[] }) {
  const years = useMemo(() => Array.from(new Set(entries.map((e) => e.year))).sort((a, b) => b - a), [entries]);
  const [pinned, setPinned] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = hovered ?? pinned;
  const activeYears = active ? entries.filter((e) => e.venue === active).map((e) => e.year).sort((a, b) => b - a) : [];

  return (
    <div>
      <ol className="rev" data-picking={active !== null} onMouseLeave={() => setHovered(null)}>
        {years.map((y) => {
          const row = entries.filter((e) => e.year === y);
          return (
            <li className="rev-row" key={y}>
              <p>
                <span className="rev-year nums">{y}</span>
                <span className="rev-count">{row.length} {row.length === 1 ? "venue" : "venues"}</span>
              </p>
              <ul className="rev-venues" aria-label={`Venues reviewed for in ${y}`}>
                {row.map((e) => (
                  <li key={`${e.venue}-${e.role}`} className="max-w-full">
                    <button type="button" className="rev-chip" data-on={active === e.venue} aria-pressed={pinned === e.venue}
                      onMouseEnter={() => setHovered(e.venue)} onFocus={() => setHovered(e.venue)} onBlur={() => setHovered(null)}
                      onClick={() => setPinned(pinned === e.venue ? null : e.venue)}>
                      {e.venue}{e.role && e.role !== "Reviewer" ? <span className="ml-2 font-normal opacity-75">{e.role}</span> : null}
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
      <p className="rev-note t-small" aria-live="polite">
        {active ? `${active}: reviewed in ${listYears(activeYears)}.` : ""}
      </p>
    </div>
  );
}
