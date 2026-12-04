"use client";
import { useDeferredValue, useId, useMemo, useState } from "react";
import PublicationEntry, { type PubItem } from "./PublicationEntry";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export default function PublicationsBrowser({ items }: { items: PubItem[] }) {
  const [type, setType] = useState("All");
  const [year, setYear] = useState("All");
  const [q, setQ] = useState("");
  const searchId = useId();
  const yearId = useId();
  const dq = useDeferredValue(q.trim().toLowerCase());
  const types = useMemo(() => ["All", ...Array.from(new Set(items.map((p) => p.type)))], [items]);
  const years = useMemo(() => Array.from(new Set(items.map((p) => p.year))).sort((a, b) => b - a), [items]);
  const filtered = items.filter((p) =>
    (type === "All" || p.type === type) && (year === "All" || String(p.year) === year) &&
    (!dq || `${p.title} ${p.authors} ${p.venue} ${p.venueTag ?? ""} ${p.abstract ?? ""}`.toLowerCase().includes(dq)));
  const shownYears = Array.from(new Set(filtered.map((p) => p.year))).sort((a, b) => b - a);
  const filtering = type !== "All" || year !== "All" || q !== "";
  const reset = () => { setType("All"); setYear("All"); setQ(""); };

  return (
    <>
      <div className="pub-tools">
        <ToggleGroup type="single" variant="outline" spacing={1.5} value={type} onValueChange={(v) => setType(v || "All")} className="chip-rail w-auto max-w-full" aria-label="Publication type">
          {types.map((t) => <ToggleGroupItem key={t} value={t}>{t}</ToggleGroupItem>)}
        </ToggleGroup>
        <div>
          <label htmlFor={yearId} className="sr-only">Year</label>
          <select id={yearId} className="select nums" value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="All">All years</option>
            {years.map((y) => <option key={y} value={String(y)}>{y}</option>)}
          </select>
        </div>
        <div className="relative min-w-0">
          <label htmlFor={searchId} className="sr-only">Search publications</label>
          <Input id={searchId} type="search" inputMode="search" enterKeyHint="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title, author, venue" className="h-11 rounded-full px-5 max-sm:h-10" />
        </div>
      </div>
      <p className="t-small t-muted mt-3 nums" aria-live="polite">
        {filtered.length} of {items.length} publications
        {filtering && <> · <button type="button" className="link" onClick={reset}>Clear filters</button></>}
      </p>

      {shownYears.map((y) => (
        <section className="pub-year" key={y} aria-label={`${y}`}>
          <h2 className="t-h2 nums t-muted">{y}</h2>
          <div className="rows">{filtered.filter((p) => p.year === y).map((p) => <PublicationEntry key={p.id} pub={p} />)}</div>
        </section>
      ))}
      {filtered.length === 0 && (
        <div className="py-16">
          <p className="t-h3 font-display">{items.length === 0 ? "No publications have been listed yet." : "No publication matches these filters."}</p>
          {items.length > 0 && <div className="mt-5"><Button type="button" variant="secondary" onClick={reset}>Clear filters</Button></div>}
        </div>
      )}
    </>
  );
}
