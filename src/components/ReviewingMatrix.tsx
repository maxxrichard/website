"use client";
import { useMemo, useState } from "react";

export type ReviewEntry = { year: number; venue: string; role: string; url: string | null };

/**
 * Reviewing record as a venue-by-year table. Picking a year (pointer, keyboard or tap)
 * lights up its column, so one year or one venue can be read at a glance.
 */
export default function ReviewingMatrix({ entries }: { entries: ReviewEntry[] }) {
  const years = useMemo(() => Array.from(new Set(entries.map((e) => e.year))).sort((a, b) => b - a), [entries]);
  const venues = useMemo(() => Array.from(new Set(entries.map((e) => e.venue))), [entries]);
  const [active, setActive] = useState<number | null>(null);
  const find = (venue: string, year: number) => entries.find((e) => e.venue === venue && e.year === year);
  const count = (year: number) => entries.filter((e) => e.year === year).length;

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Highlight a year">
        {years.map((y) => (
          <button key={y} type="button" aria-pressed={active === y} onClick={() => setActive(active === y ? null : y)}
            onMouseEnter={() => setActive(y)} onFocus={() => setActive(y)}
            className="nums inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-4 text-[15px] font-semibold transition-[background-color,color,border-color,transform] duration-200 active:scale-[.97] aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background">
            {y} <span className="font-normal opacity-70">{count(y)} {count(y) === 1 ? "venue" : "venues"}</span>
          </button>
        ))}
      </div>
      <div className="relative overflow-x-auto" onMouseLeave={() => setActive(null)}>
        <table className="matrix">
          <caption className="sr-only">Venues reviewed for, by year</caption>
          <thead>
            <tr>
              <th scope="col" className="!text-left !pl-0 !font-sans !text-[14.5px] !font-normal t-muted">Venue</th>
              {years.map((y) => <th key={y} scope="col" className="year nums" data-active={active === y} onMouseEnter={() => setActive(y)}>{y}</th>)}
            </tr>
          </thead>
          <tbody>
            {venues.map((v) => (
              <tr key={v}>
                <th scope="row">{v}</th>
                {years.map((y) => {
                  const e = find(v, y);
                  return (
                    <td key={y} className="year" data-active={active === y} onMouseEnter={() => setActive(y)}>
                      {e
                        ? (e.url
                          ? <a href={e.url} target="_blank" rel="noreferrer" title={`${e.role}, ${v} ${y}`}><span className="mark" /><span className="sr-only">{e.role}</span></a>
                          : <span title={`${e.role}, ${v} ${y}`}><span className="mark" /><span className="sr-only">{e.role}</span></span>)
                        : <span className="none" aria-hidden="true" />}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
