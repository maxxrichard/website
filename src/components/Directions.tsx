"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { ResearchArea } from "@/db/schema";
import { Arrow } from "@/components/ui/button";
import DirectionGlyph from "@/components/DirectionGlyph";

const GROUPS: [string, string][] = [["method", "Methods"], ["domain", "Applications"]];

/**
 * Research directions as two rows of keywords: the computer-science methods and where they
 * are applied. One keyword per row is selected (pointing at it, focusing it or tapping it
 * selects it) and its panel shows underneath: a line drawing, the description, selected work
 * and the link to its project. Every panel stays in the page, stacked in one cell, so the
 * row never changes height.
 */
export default function Directions({ areas }: { areas: ResearchArea[] }) {
  if (areas.length === 0) return null;
  const kindOf = (a: ResearchArea) => (a.kind === "domain" ? "domain" : "method");
  return (
    <div className="directions" data-reveal>
      {GROUPS.map(([kind, label]) => {
        const items = areas.filter((a) => kindOf(a) === kind);
        return items.length > 0 ? <Group key={kind} label={label} items={items} /> : null;
      })}
    </div>
  );
}

function Group({ label, items }: { label: string; items: ResearchArea[] }) {
  const [active, setActive] = useState(0);
  const uid = useId();
  return (
    <section className="dir-row" aria-label={label}>
      <h3 className="dir-label">{label}</h3>
      <div className="min-w-0">
        <ul className="dir-words">
          {items.map((a, i) => (
            <li key={a.id}>
              <button
                type="button"
                className="dir-word"
                aria-pressed={i === active}
                aria-describedby={a.description ? `${uid}-${i}` : undefined}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") setActive(i); }}
              >
                {a.title}
              </button>
            </li>
          ))}
        </ul>
        <div className="dir-panels">
          {items.map((a, i) => {
            const points = (a.highlights ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
            return (
              <div className="dir-panel" key={a.id} data-active={i === active}>
                <div className="dir-figure"><DirectionGlyph name={a.icon} /></div>
                <div className="min-w-0">
                  {a.description && <p className="dir-desc" id={`${uid}-${i}`}>{a.description}</p>}
                  {points.length > 0 && <ul className="dir-points">{points.map((p) => <li key={p}>{p}</li>)}</ul>}
                  {a.url && (a.url.startsWith("/")
                    ? <Link href={a.url} className="dir-link">View the project <Arrow /></Link>
                    : <a href={a.url} target="_blank" rel="noreferrer" className="dir-link">View the project <Arrow /></a>)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
